// Separate from Soundscape so music settings never mute gameplay feedback.
export class JourneyMusic {
  constructor() {
    this.voices = [];
    this.key = null;
    this.unlocked = false;
    this.paused = document.hidden;
    this.ducked = false;
    this.volume = .25;
    this.muted = false;
    this.last = 0;
    try {
      const saved = JSON.parse(localStorage.getItem("openwild:music") || "null");
      if (saved) {
        this.volume = Number.isFinite(saved.volume) ? Math.max(0, Math.min(1, saved.volume)) : .25;
        this.muted = Boolean(saved.muted);
      }
    } catch { /* Settings storage is optional. */ }
    const panel = document.createElement("details");
    panel.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:100;background:#f6efdf;color:#22302b;padding:8px;border-radius:8px;max-width:300px";
    panel.innerHTML = '<summary>Music & credits</summary><label>Music volume <input type="range" min="0" max="1" step=".01" aria-label="Music volume"></label><br><label><input type="checkbox"> Mute music</label><p role="status"></p><button type="button">Retry music</button><p><a href="' + import.meta.env.BASE_URL + 'audio/music/CREDITS.txt" target="_blank" rel="noopener">Music credits and sources</a></p>';
    document.body.append(panel);
    const slider = panel.querySelector('[type="range"]'), mute = panel.querySelector('[type="checkbox"]');
    slider.value = this.volume; mute.checked = this.muted;
    const save = () => { this.volume = Number(slider.value); this.muted = mute.checked; try { localStorage.setItem("openwild:music", JSON.stringify({volume:this.volume,muted:this.muted})); } catch {} };
    slider.addEventListener("input", save); mute.addEventListener("change", save);
    this.status = panel.querySelector('[role="status"]');
    panel.querySelector("button").onclick = () => { this.unlocked = true; this.voices.forEach(v => { v.audio.load(); if (!this.paused) this.play(v); }); };
    const unlock = () => {
      this.unlocked = true;
      if (!this.paused) this.voices.filter(v => v.target === 1 && v.audio.paused).forEach(v => this.play(v));
    };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    document.addEventListener("visibilitychange", () => this.syncPause());
    this.timer = setInterval(() => this.tick(), 40);
  }
  play(v) {
    v.audio.play().then(() => { this.status.textContent = ""; }).catch(() => { this.status.textContent = "Music unavailable. Use Retry music. You can keep playing."; });
  }
  select(key, restart = false) {
    // Registry chapter numbers are zero-padded ("01" to "04").
    key = key.replace(/^chapter0+([1-4])$/, "chapter$1");
    if (!["prologue", "chapter1", "chapter2", "chapter3", "chapter4", "epilogue"].includes(key)) {
      this.status.textContent = "Unknown music stage: " + key;
      return;
    }
    if (key === this.key && !restart) return;
    this.key = key;
    // Bound active voices even when chapters change rapidly.
    while (this.voices.length > 1) this.voices.shift().audio.pause();
    this.voices.forEach(v => { v.target = 0; });
    const audio = new Audio(import.meta.env.BASE_URL + 'audio/music/' + key + '.mp3');
    audio.preload = "auto";
    audio.loop = true;
    audio.volume = 0;
    audio.onerror = () => { this.status.textContent = "Music could not load. Use Retry music."; };
    const voice = {audio,level:0,target:1};
    this.voices.push(voice);
    if (this.unlocked && !this.paused) this.play(voice);
  }
  syncPause() {
    const next = Boolean(this.gamePaused || document.hidden);
    if (next === this.paused) return;
    this.paused = next;
    this.voices.forEach(v => next ? v.audio.pause() : this.unlocked && this.play(v));
    this.last = performance.now();
  }
  update(state, dialogue) {
    this.gamePaused = ["paused", "hand_lost", "HAND_LOST"].includes(state);
    this.ducked = Boolean(dialogue);
    this.syncPause();
  }
  tick() {
    const now = performance.now(), dt = this.last ? Math.min(.1,(now-this.last)/1000) : .04;
    this.last = now;
    if (this.paused) return;
    for (const v of this.voices) {
      v.level += Math.sign(v.target-v.level)*Math.min(Math.abs(v.target-v.level),dt/1.5);
      v.audio.volume = Math.max(0,Math.min(1,v.level*this.volume*(this.muted?0:1)*(this.ducked?.35:1)));
    }
    this.voices = this.voices.filter(v => { if (v.target===0&&v.level===0) {v.audio.pause();return false;} return true; });
  }
}
export const journeyMusic = new JourneyMusic();
journeyMusic.select("prologue");
