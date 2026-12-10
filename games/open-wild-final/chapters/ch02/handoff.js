const observer = new MutationObserver(() => {
 if(parent!==window && document.querySelector(".chapter-results:not([hidden])")){
  observer.disconnect();
  parent.postMessage({type:"open-wild:complete", memories:[3,4]},location.origin);
 }
});
observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["hidden"]});
