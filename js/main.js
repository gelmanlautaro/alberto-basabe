document.getElementById("year").textContent = new Date().getFullYear();

const header = document.getElementById("site-header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");
navToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => mainNav.classList.remove("open"));
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const featuredAudio = document.getElementById("featured-audio");
const audioToggle = document.getElementById("audio-toggle");
const featuredPlayer = document.getElementById("featured-player");
const audioProgress = document.getElementById("audio-progress");
const audioCurrent = document.getElementById("audio-current");
const audioDuration = document.getElementById("audio-duration");
const audioButtonLabel = audioToggle?.querySelector(".player-button-label");
const heroAudioButton = document.getElementById("hero-audio-button");

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
};

if (featuredAudio && audioToggle) {
  const updatePlayerState = (isPlaying) => {
    featuredPlayer.classList.toggle("is-playing", isPlaying);
    audioToggle.setAttribute("aria-pressed", String(isPlaying));
    audioToggle.setAttribute("aria-label", isPlaying ? "Pausar interpretación en vivo" : "Reproducir interpretación en vivo");
    audioButtonLabel.textContent = isPlaying ? "Pausar audio" : "Reproducir audio";
  };

  audioToggle.addEventListener("click", async () => {
    if (featuredAudio.paused) {
      try {
        await featuredAudio.play();
      } catch (error) {
        updatePlayerState(false);
      }
    } else {
      featuredAudio.pause();
    }
  });

  heroAudioButton?.addEventListener("click", async (event) => {
    event.preventDefault();
    document.getElementById("musica").scrollIntoView({ behavior: "smooth", block: "center" });
    if (featuredAudio.paused) {
      try {
        await featuredAudio.play();
      } catch (error) {
        updatePlayerState(false);
      }
    }
  });

  featuredAudio.addEventListener("play", () => updatePlayerState(true));
  featuredAudio.addEventListener("pause", () => updatePlayerState(false));
  featuredAudio.addEventListener("ended", () => updatePlayerState(false));

  featuredAudio.addEventListener("loadedmetadata", () => {
    audioDuration.textContent = formatTime(featuredAudio.duration);
  });

  featuredAudio.addEventListener("timeupdate", () => {
    const progress = featuredAudio.duration ? (featuredAudio.currentTime / featuredAudio.duration) * 100 : 0;
    audioProgress.value = progress;
    audioProgress.style.setProperty("--audio-progress", `${progress}%`);
    audioCurrent.textContent = formatTime(featuredAudio.currentTime);
  });

  audioProgress.addEventListener("input", () => {
    if (!featuredAudio.duration) return;
    const progress = Number(audioProgress.value);
    featuredAudio.currentTime = (progress / 100) * featuredAudio.duration;
    audioProgress.style.setProperty("--audio-progress", `${progress}%`);
  });
}
