(() => {
  const panel = document.getElementById("panel");
  let sent = false;
  new MutationObserver(() => {
    if (sent || parent === window || !panel.querySelector(".ending-kicker")) return;
    sent = true;
    const memories = [...panel.querySelectorAll(".memory-shelf figcaption")].map(label =>
      label.textContent.trim() === "Still Moving" ? 5 : 6
    );
    setTimeout(() => parent.postMessage({type:"open-wild:complete",memories}, location.origin), 2200);
  }).observe(panel, {childList:true});
})();
