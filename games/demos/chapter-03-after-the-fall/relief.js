import * as T from 'three';

export function makeReliefFacade(texture, faceMaterial, edgeMaterial){
  const grid=104;
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=grid;
  const ctx=canvas.getContext('2d');
  ctx.drawImage(texture.image,0,0,grid,grid);
  const alpha=ctx.getImageData(0,0,grid,grid).data;
  const filled=(x,y)=>x>=0&&y>=0&&x<grid&&y<grid&&alpha[(y*grid+x)*4+3]>88;
  const face=[],faceUV=[],side=[];
  const point=(x,y,z)=>[x/grid-.5,1-y/grid,z];
  const quad=(buffer,a,b,c,d)=>buffer.push(...a,...b,...c,...a,...c,...d);
  function faceCell(x,y,end){
    quad(face,point(x,y,0),point(x,y+1,0),point(end,y+1,0),point(end,y,0));
    const a=point(x,y,0),b=point(x,y+1,0),c=point(end,y+1,0),d=point(end,y,0);
    for(const [u,v] of [a,b,c,a,c,d])faceUV.push(u+.5,v);
  }
  function wall(x,y,dx,dy){
    const from=point(x,y,0),to=point(x+dx,y+dy,0);
    quad(side,from,to,point(x+dx,y+dy,-1),point(x,y,-1));
  }
  for(let y=0;y<grid;y++)for(let x=0;x<grid;x++){
    if(!filled(x,y))continue;
    if(!filled(x-1,y)){
      let end=x+1;while(filled(end,y))end++;
      faceCell(x,y,end);
    }
    if(!filled(x,y-1))wall(x,y,1,0);
    if(!filled(x+1,y))wall(x+1,y,0,1);
    if(!filled(x,y+1))wall(x+1,y+1,-1,0);
    if(!filled(x-1,y))wall(x,y+1,0,-1);
  }
  function geometry(positions,uv){
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    if(uv)geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.computeVertexNormals();
    return geo;
  }
  const frontGeometry=geometry(face,faceUV), sideGeometry=geometry(side);
  const front=new T.Mesh(frontGeometry,faceMaterial);
  const back=new T.Mesh(frontGeometry,edgeMaterial);
  const returns=new T.Mesh(sideGeometry,edgeMaterial);
  back.position.z=-1;
  for(const mesh of [front,back,returns])mesh.castShadow=mesh.receiveShadow=true;
  const building=new T.Group();
  building.add(front,back,returns);
  return building;
}
