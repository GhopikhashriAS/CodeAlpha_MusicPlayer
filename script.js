(() => {
  "use strict";

  /*
   * Ten local recordings only. Every URL points to a file inside assets/audio/.
   * Licences were checked on the linked Wikimedia Commons file pages; see
   * MUSIC_CREDITS.md for the full attribution and redistribution notes.
   */
  const TRACKS = Object.freeze([
    {
      id: "no-cadillac",
      title: "No Cadillac",
      artist: "Loyalty Freak Music",
      duration: "2:51",
      src: "assets/audio/01-no-cadillac.ogg",
      art: "assets/artwork/track-01.svg",
      sourceLabel: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_No_Cadillac.ogg",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    {
      id: "softly",
      title: "Softly",
      artist: "Loyalty Freak Music",
      duration: "4:22",
      src: "assets/audio/02-softly.ogg",
      art: "assets/artwork/track-02.svg",
      sourceLabel: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_06_-_Softly.ogg",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    {
      id: "everyone",
      title: "Everyone",
      artist: "Loyalty Freak Music",
      duration: "4:49",
      src: "assets/audio/03-everyone.ogg",
      art: "assets/artwork/track-03.svg",
      sourceLabel: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_02_-_Everyone.ogg",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    {
      id: "coexistenz",
      title: "Coexistenz",
      artist: "Loyalty Freak Music",
      duration: "2:36",
      src: "assets/audio/04-coexistenz.ogg",
      art: "assets/artwork/track-04.svg",
      sourceLabel: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_01_-_Coexistenz.ogg",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    {
      id: "merfolk-music-box",
      title: "Merfolk Music Box",
      artist: "Komiku",
      duration: "1:03",
      src: "assets/audio/05-merfolk-music-box.ogg",
      art: "assets/artwork/track-05.svg",
      sourceLabel: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Komiku_-_46_-_Merfolk_Music_Box.ogg",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    {
      id: "promenade-tranquillo",
      title: "Promenade Tranquillo",
      artist: "Skidmore College Orchestra",
      duration: "0:43",
      src: "assets/audio/06-promenade-tranquillo.ogg",
      art: "assets/artwork/track-06.svg",
      sourceLabel: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Skidmore_College_Orchestra_-_08_-_Promenade_Tranquillo.ogg",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    {
      id: "bydlo",
      title: "Bydlo (Sempre moderato pesante)",
      artist: "Skidmore College Orchestra",
      duration: "2:21",
      src: "assets/audio/07-bydlo.ogg",
      art: "assets/artwork/track-07.svg",
      sourceLabel: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Skidmore_College_Orchestra_-_07_-_IV_Bydlo_Sempre_moderato_pesante.ogg",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    {
      id: "hungarian-dance",
      title: "Hungarian Dance",
      artist: "Victor Herbert Orchestra",
      duration: "2:00",
      src: "assets/audio/08-hungarian-dance.ogg",
      art: "assets/artwork/track-08.svg",
      sourceLabel: "Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Victor_Herbert_Orchestra_-_10_-_1910_-_Hungarian_Dance.ogg",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    {
      id: "minute-waltz",
      title: "Minute Waltz (Op. 64 No. 1)",
      artist: "Frédéric Chopin",
      duration: "1:47",
      src: "assets/audio/09-waltz-minute.ogg",
      art: "assets/artwork/track-09.svg",
      sourceLabel: "Internet Archive · Musopen",
      sourceUrl: "https://archive.org/details/musopen-chopin",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    {
      id: "nocturne-op9-no2",
      title: "Nocturne in E-flat major (Op. 9 No. 2)",
      artist: "Frédéric Chopin",
      duration: "4:37",
      src: "assets/audio/10-nocturne-op9-no2.ogg",
      art: "assets/artwork/track-10.svg",
      sourceLabel: "Internet Archive · Musopen",
      sourceUrl: "https://archive.org/details/musopen-chopin",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    }
  ]);

  const audio = document.getElementById("audio");
  const els = {
    trackList: document.getElementById("track-list"),
    trackCount: document.getElementById("track-count"),
    nowKicker: document.getElementById("now-kicker"),
    nowTitle: document.getElementById("now-title"),
    nowArtist: document.getElementById("now-artist"),
    nowSource: document.getElementById("now-source"),
    nowLicense: document.getElementById("now-license"),
    playerArt: document.getElementById("player-art"),
    playerTitle: document.getElementById("player-title"),
    playerArtist: document.getElementById("player-artist"),
    playerStatus: document.getElementById("player-status"),
    playButton: document.getElementById("play-button"),
    heroPlay: document.getElementById("hero-play"),
    heroPlayText: document.querySelector("#hero-play span"),
    progress: document.getElementById("progress"),
    currentTime: document.getElementById("current-time"),
    durationTime: document.getElementById("duration-time"),
    volume: document.getElementById("volume"),
    volumeValue: document.getElementById("volume-value"),
    autoplay: document.getElementById("autoplay"),
    prevButton: document.getElementById("prev-button"),
    nextButton: document.getElementById("next-button"),
    heroPrev: document.getElementById("hero-prev"),
    heroNext: document.getElementById("hero-next"),
    playAll: document.getElementById("play-all")
  };

  let currentIndex = 0;
  let isSeeking = false;
  let currentStatus = "Ready";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTime(seconds, roundSeconds = false) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const whole = roundSeconds ? Math.round(seconds) : Math.floor(seconds);
    const minutes = Math.floor(whole / 60);
    const remainder = whole % 60;
    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }

  function parseFallbackDuration(value) {
    const parts = String(value || "").split(":").map(Number);
    if (parts.length === 2 && parts.every(Number.isFinite)) return parts[0] * 60 + parts[1];
    return 0;
  }

  function getDuration() {
    if (Number.isFinite(audio.duration) && audio.duration > 0) return audio.duration;
    return parseFallbackDuration(TRACKS[currentIndex]?.duration);
  }

  function setRangeFill(input, percent) {
    const safe = Math.max(0, Math.min(100, Number(percent) || 0));
    input.style.setProperty("--fill", `${safe}%`);
  }

  function setStatus(text) {
    currentStatus = text;
    els.playerStatus.textContent = text;
    updateTrackRows();
  }

  function setPlayingUI(isPlaying) {
    els.playButton.classList.toggle("is-playing", isPlaying);
    els.playButton.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
    els.heroPlay.classList.toggle("is-playing", isPlaying);
    els.heroPlayText.textContent = isPlaying ? "Pause track" : "Play track";
  }

  function updateTrackRows() {
    const rows = els.trackList.querySelectorAll(".track-row");
    rows.forEach((row, index) => {
      const isActive = index === currentIndex;
      row.classList.toggle("is-active", isActive);
      const button = row.querySelector(".track-select");
      if (button) button.setAttribute("aria-current", isActive ? "true" : "false");
      const state = row.querySelector(".track-state");
      if (state) state.textContent = isActive ? currentStatus : "";
    });
  }

  function renderTrackList() {
    els.trackCount.textContent = `${TRACKS.length} tracks`;
    els.trackList.innerHTML = TRACKS.map((track, index) => `
      <li class="track-row" data-index="${index}">
        <button class="track-select" type="button" data-index="${index}">
          <span class="sr-only">Play </span>
          <span class="track-number">${String(index + 1).padStart(2, "0")}</span>
          <span class="track-thumb" aria-hidden="true">
            <img src="${escapeHtml(track.art)}" alt="" width="50" height="50" loading="lazy" />
          </span>
          <span class="track-copy">
            <strong>${escapeHtml(track.title)}</strong>
            <span><span class="sr-only">by </span>${escapeHtml(track.artist)}</span>
          </span>
          <span class="track-duration"><span class="sr-only">duration </span>${escapeHtml(track.duration)}</span>
          <span class="track-state" aria-hidden="true"></span>
        </button>
      </li>
    `).join("");
  }

  function updateTrackUI() {
    const track = TRACKS[currentIndex];
    if (!track) return;

    document.title = `${track.title} — Isai Nilai`;
    els.nowKicker.textContent = `Now playing · ${String(currentIndex + 1).padStart(2, "0")} / ${TRACKS.length}`;
    els.nowTitle.textContent = track.title;
    els.nowArtist.textContent = track.artist;
    els.nowSource.href = track.sourceUrl;
    els.nowSource.textContent = `Source · ${track.sourceLabel}`;
    els.nowLicense.href = track.licenseUrl;
    els.nowLicense.textContent = track.license;
    els.playerArt.src = track.art;
    els.playerArt.alt = "";
    els.playerTitle.textContent = track.title;
    els.playerArtist.textContent = track.artist;
    els.durationTime.textContent = track.duration;
    els.currentTime.textContent = "0:00";
    els.progress.value = "0";
    setRangeFill(els.progress, 0);
    updateTrackRows();
  }

  function resetProgressUI() {
    els.progress.value = "0";
    els.currentTime.textContent = "0:00";
    setRangeFill(els.progress, 0);
  }

  function loadTrack(index, play = false, restart = false) {
    const nextIndex = ((index % TRACKS.length) + TRACKS.length) % TRACKS.length;
    const track = TRACKS[nextIndex];
    const isSameSource = audio.dataset.trackId === track.id && Boolean(audio.src) && !audio.error;
    const changing = !isSameSource;

    currentIndex = nextIndex;

    if (changing) {
      audio.pause();
      audio.dataset.trackId = track.id;
      audio.src = track.src;
      audio.load();
    } else if (restart) {
      audio.currentTime = 0;
    }

    updateTrackUI();
    setStatus(changing ? "Ready" : (audio.paused ? "Selected" : "Playing"));
    setPlayingUI(!audio.paused && !audio.ended);

    if (play) playAudio();
  }

  function playAudio() {
    if (!audio.dataset.trackId || audio.error) {
      loadTrack(currentIndex, false);
    }
    if (audio.ended) audio.currentTime = 0;

    setStatus("Loading");
    const attempt = audio.play();
    if (attempt && typeof attempt.then === "function") {
      attempt.catch(() => {
        setStatus("Press play to start");
        setPlayingUI(false);
      });
    }
  }

  function togglePlayback() {
    if (audio.paused) playAudio();
    else audio.pause();
  }

  function goToTrack(direction) {
    loadTrack(currentIndex + direction, true);
  }

  function playAll() {
    loadTrack(0, true, true);
  }

  function updateProgressFromAudio() {
    const duration = getDuration();
    const current = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const percent = duration > 0 ? (current / duration) * 100 : 0;

    if (!isSeeking) {
      els.progress.value = String(percent);
      setRangeFill(els.progress, percent);
      els.currentTime.textContent = formatTime(current);
    }
    if (duration > 0) els.durationTime.textContent = formatTime(duration, true);
  }

  function setVolume(value) {
    const volume = Math.max(0, Math.min(1, Number(value) || 0));
    audio.volume = volume;
    els.volume.value = String(volume);
    els.volumeValue.textContent = `${Math.round(volume * 100)}%`;
    setRangeFill(els.volume, volume * 100);
  }

  /* ---------- Events ---------- */

  els.trackList.addEventListener("click", (event) => {
    const button = event.target.closest(".track-select");
    if (!button) return;
    const index = Number(button.dataset.index);
    if (!Number.isInteger(index)) return;
    loadTrack(index, true);
  });

  els.playButton.addEventListener("click", togglePlayback);
  els.heroPlay.addEventListener("click", togglePlayback);
  els.prevButton.addEventListener("click", () => goToTrack(-1));
  els.nextButton.addEventListener("click", () => goToTrack(1));
  els.heroPrev.addEventListener("click", () => goToTrack(-1));
  els.heroNext.addEventListener("click", () => goToTrack(1));
  els.playAll.addEventListener("click", playAll);

  els.progress.addEventListener("input", () => {
    isSeeking = true;
    const duration = getDuration();
    const percent = Number(els.progress.value) || 0;
    if (duration > 0) els.currentTime.textContent = formatTime((percent / 100) * duration);
    setRangeFill(els.progress, percent);
  });

  els.progress.addEventListener("change", () => {
    const duration = getDuration();
    const percent = Number(els.progress.value) || 0;
    if (duration > 0) audio.currentTime = (percent / 100) * duration;
    isSeeking = false;
    updateProgressFromAudio();
  });

  els.volume.addEventListener("input", () => setVolume(els.volume.value));

  audio.addEventListener("play", () => {
    setStatus("Playing");
    setPlayingUI(true);
  });

  audio.addEventListener("playing", () => {
    setStatus("Playing");
    setPlayingUI(true);
  });

  audio.addEventListener("pause", () => {
    if (!audio.ended) setStatus("Paused");
    setPlayingUI(false);
  });

  audio.addEventListener("waiting", () => {
    setStatus("Loading");
  });

  audio.addEventListener("canplay", () => {
    if (!audio.paused) setStatus("Playing");
  });

  audio.addEventListener("timeupdate", updateProgressFromAudio);

  audio.addEventListener("loadedmetadata", updateProgressFromAudio);
  audio.addEventListener("durationchange", updateProgressFromAudio);

  audio.addEventListener("ended", () => {
    if (els.autoplay.checked && TRACKS.length > 1) {
      loadTrack(currentIndex + 1, true);
    } else {
      setStatus("Finished");
      setPlayingUI(false);
      updateProgressFromAudio();
    }
  });

  audio.addEventListener("error", () => {
    setStatus("Audio unavailable");
    setPlayingUI(false);
  });

  /* ---------- Initial state ---------- */

  renderTrackList();
  setVolume(0.8);
  loadTrack(0, false);
})();
