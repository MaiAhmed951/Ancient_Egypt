
(() => {
  "use strict";

  if (document.getElementById("dae-music-player")) return;

  const STORAGE_KEY = "dae_music_enabled";
  const TIME_KEY = "dae_music_time";

  const scriptURL = document.currentScript.src;
  const projectRoot = new URL("./", scriptURL);
  const audioURL = new URL("audio/background-music.mp3", projectRoot);

  const audio = new Audio(audioURL.href);
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0.28;

  const player = document.createElement("button");
  player.id = "dae-music-player";
  player.type = "button";
  player.className = "dae-music-player";
  player.setAttribute("aria-label", "تشغيل الموسيقى");
  player.innerHTML = '<span class="dae-music-icon">♫</span>';

  document.body.appendChild(player);

  let isPlaying = false;

  function updateButton() {
    player.classList.toggle("is-playing", isPlaying);

    player.innerHTML = isPlaying
      ? '<span class="dae-music-icon">♫</span>'
      : '<span class="dae-music-icon">♫</span>';

    player.setAttribute(
      "aria-label",
      isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى"
    );
  }

  async function startMusic() {
    try {
      await audio.play();
      isPlaying = true;
      localStorage.setItem(STORAGE_KEY, "true");
      updateButton();
    } catch (error) {
      isPlaying = false;
      updateButton();
      console.error("Music playback error:", error);
      alert("تعذر تشغيل الموسيقى. تأكدي من وجود ملف الصوت في المسار الصحيح.");
    }
  }

  function stopMusic() {
    audio.pause();
    isPlaying = false;
    localStorage.setItem(STORAGE_KEY, "false");
    updateButton();
  }

  player.addEventListener("click", () => {
    if (audio.paused) {
      startMusic();
    } else {
      stopMusic();
    }
  });

  audio.addEventListener("play", () => {
    isPlaying = true;
    updateButton();
  });

  audio.addEventListener("pause", () => {
    isPlaying = false;
    updateButton();
  });

  audio.addEventListener("error", () => {
    console.error("Audio file could not be loaded:", audioURL.href);
  });

  audio.addEventListener("loadedmetadata", () => {
    const savedTime = Number(sessionStorage.getItem(TIME_KEY) || 0);

    if (
      Number.isFinite(savedTime) &&
      savedTime > 0 &&
      savedTime < audio.duration
    ) {
      audio.currentTime = savedTime;
    }
  });

  window.addEventListener("pagehide", () => {
    if (Number.isFinite(audio.currentTime)) {
      sessionStorage.setItem(TIME_KEY, String(audio.currentTime));
    }
  });

  updateButton();
})();
