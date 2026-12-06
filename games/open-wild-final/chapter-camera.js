(() => {
  if (parent === window) return;
  const media = navigator.mediaDevices;
  if (media) {
    const native = media.getUserMedia.bind(media);
    media.getUserMedia = constraints => {
      const feed = constraints?.video && !constraints.audio && parent.openWildCamera?.();
      return feed ? Promise.resolve(feed) : native(constraints);
    };
  }
  window.addEventListener("message", event => {
    if (event.source !== parent || event.origin !== location.origin ||
        event.data?.type !== "open-wild:setup") return;
    const { chapter, cameraEnabled } = event.data;
    const find = label => [...document.querySelectorAll("button")].find(button =>
      !button.disabled && button.getClientRects().length && button.textContent.trim() === label);
    function whenReady(get, next) {
      let attempts=0;
      const timer=setInterval(()=>{
        const button=get();
        if(button){clearInterval(timer);button.click();next?.();}
        else if(++attempts>=200)clearInterval(timer);
      },120);
    }
    if(chapter===1) whenReady(()=>find(cameraEnabled?"Motion Mode":"Manual Mode"));
    if(chapter===3 && cameraEnabled) whenReady(()=>find("Motion Controls"),()=>whenReady(()=>find("Enable Camera")));
    if(chapter===4 && cameraEnabled) whenReady(()=>find("Enable Motion"));
  });
})();
