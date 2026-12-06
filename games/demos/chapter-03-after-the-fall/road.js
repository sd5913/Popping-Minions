import * as T from 'three';
export function roadSurface(sample,seed){
  const bases=['#dcb28a','#c79a72','#c19979','#a46748','#ad7956','#c08f61'];
  return bases.map((color,id)=>{
    const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
    const c=canvas.getContext('2d');
    c.fillStyle=color;c.fillRect(0,0,512,512);
    c.globalAlpha=.30;c.drawImage(sample,0,0,512,512);c.globalAlpha=1;
    const n=(j)=>seed(j+id*233);
    for(let i=0;i<13000;i++){
      c.fillStyle=n(i+4)>.48?'#ffebc329':'#47211624';
      c.fillRect(n(i*2)*512,n(i*2+1)*512,1+n(i+8)*4,1+n(i+9)*2);
    }
    const seams=id<3?[.32,.68]:[.22,.49,.79];
    for(const seam of seams){
      c.beginPath();c.moveTo(0,seam*512);
      for(let x=16;x<=512;x+=16)c.lineTo(x,seam*512+(n(x+seam*1000)-.5)*13);
      c.strokeStyle='#5e331c8c';c.lineWidth=4;c.stroke();
      c.translate(0,4);c.strokeStyle='#f9d6a77d';c.lineWidth=3;c.stroke();c.translate(0,-4);
    }
    for(let i=0;i<3;i++){
      const x=(.2+n(i+33)*.6)*512,y=n(i+47)*460;
      c.beginPath();c.moveTo(x,y);c.lineTo(x+15,y+20);c.lineTo(x+32,y+24);c.lineTo(x+38,y+51);
      c.strokeStyle='#673e2987';c.lineWidth=2;c.stroke();
    }
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.035,roughness:.95});
  });
}
