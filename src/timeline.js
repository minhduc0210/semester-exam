import { VIDEO_CONFIG } from "./config.js";
import { createPlanetScene } from "./scenes/planet3d.js";

window.__timelines = window.__timelines || {};

const canvas = document.getElementById("three-canvas");
const planet = createPlanetScene(canvas);

const planetState = { t: 0, camZ: 7.4, scale: 1.0, opacity: 1.0 };
const updatePlanet = () => {
  planet.renderAt(planetState.t, planetState.camZ, planetState.scale, planetState.opacity);
};

const tl = gsap.timeline({ paused: true });

// Continuous deterministic 3D time driver across full 100s
tl.to(planetState, { t: 28, duration: 100, ease: "none", onUpdate: updatePlanet }, 0);

// === SCENE 1: INTRO (0.0s -> 16.5s) ===
const s1 = VIDEO_CONFIG.scenes.intro.start;
tl.set("#scene-1", { opacity: 1 }, s1)
  .fromTo(planetState, { camZ: 9.2, scale: 0.72, opacity: 0.4 }, { camZ: 6.4, scale: 1.05, opacity: 1, duration: 3.2, ease: "power3.out", onUpdate: updatePlanet }, s1)
  .fromTo(".planet-badge", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, s1 + 0.6)
  .fromTo(".intro-title", { y: 36, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" }, s1 + 1.1)
  .fromTo(".intro-author-pill", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "back.out(1.4)" }, s1 + 2.0)
  .fromTo(".social-orb", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, stagger: 0.18, ease: "back.out(1.6)" }, s1 + 1.6)
  .to(".social-orb", { y: -18, duration: 4.4, stagger: 0.2, yoyo: true, repeat: 1, ease: "sine.inOut" }, s1 + 2.5)
  // At 11.5s ("Chào mừng..."): glow brightly, orbit gently one loop, then glide off-screen
  .to(".social-orb", {
    scale: 1.16,
    borderColor: "rgba(253, 230, 138, 0.95)",
    boxShadow: "0 0 56px rgba(253, 230, 138, 0.85), 0 0 28px rgba(125, 211, 252, 0.75)",
    filter: "brightness(1.35) drop-shadow(0 0 22px rgba(253, 230, 138, 0.85))",
    duration: 0.65,
    ease: "power2.out"
  }, s1 + 11.45)
  .to("#orb-fb", {
    keyframes: [
      { x: 340, y: -40, rotation: 18, duration: 1.1, ease: "sine.inOut" },
      { x: 480, y: 260, rotation: 45, duration: 1.1, ease: "sine.inOut" },
      { x: 90, y: -480, rotation: 90, scale: 0.85, opacity: 0, duration: 1.2, ease: "power2.in" }
    ]
  }, s1 + 12.0)
  .to("#orb-tt", {
    keyframes: [
      { x: 40, y: 310, rotation: 18, duration: 1.1, ease: "sine.inOut" },
      { x: -320, y: 420, rotation: 45, duration: 1.1, ease: "sine.inOut" },
      { x: 480, y: -380, rotation: 90, scale: 0.85, opacity: 0, duration: 1.2, ease: "power2.in" }
    ]
  }, s1 + 12.0)
  .to("#orb-ig", {
    keyframes: [
      { x: -340, y: 40, rotation: 18, duration: 1.1, ease: "sine.inOut" },
      { x: -460, y: -260, rotation: 45, duration: 1.1, ease: "sine.inOut" },
      { x: 480, y: 380, rotation: 90, scale: 0.85, opacity: 0, duration: 1.2, ease: "power2.in" }
    ]
  }, s1 + 12.0)
  .to("#orb-yt", {
    keyframes: [
      { x: -40, y: -310, rotation: 18, duration: 1.1, ease: "sine.inOut" },
      { x: 320, y: -400, rotation: 45, duration: 1.1, ease: "sine.inOut" },
      { x: -480, y: 380, rotation: 90, scale: 0.85, opacity: 0, duration: 1.2, ease: "power2.in" }
    ]
  }, s1 + 12.0)
  .to("#scene-1", { opacity: 0, scale: 1.04, duration: 0.7, ease: "power2.inOut" }, s1 + 15.8)
  .to(planetState, { opacity: 0, duration: 0.6, onUpdate: updatePlanet }, s1 + 15.8);

// === SCENE 2: TWO-PHASE (TINH HA KNOWLEDGE GALAXY -> PHONE FEED & TRAP SHOWCASE) (16.5s -> 39.5s) ===
const s2 = VIDEO_CONFIG.scenes.risks.start;
const phoneClockEl = document.getElementById("phone-clock");
const phoneScreenEl = document.getElementById("phone-screentime");
const phoneTimeState = { mins: 80 };
const updatePhoneClock = () => {
  const m = Math.round(phoneTimeState.mins);
  const hrs = Math.floor(m / 60);
  const rem = m % 60;
  if (phoneScreenEl) phoneScreenEl.textContent = `Screen: ${hrs}h ${String(rem).padStart(2, "0")}m`;
  if (phoneClockEl) {
    const clockMins = (23 * 60 + 15 + (m - 80)) % (24 * 60);
    const ch = Math.floor(clockMins / 60);
    const cm = clockMins % 60;
    phoneClockEl.textContent = `${String(ch).padStart(2, "0")}:${String(cm).padStart(2, "0")}`;
  }
};

tl.fromTo("#scene-2", { opacity: 0 }, { opacity: 1, duration: 0.65, ease: "power2.out" }, s2)
  // Phase 1: Tinh Ha Galaxy Portal (0 -> 7.3s of Scene 2 = 16.5s -> 23.8s)
  .fromTo(".galaxy-ring-1", { rotation: 0, scale: 0.6, opacity: 0 }, { rotation: 110, scale: 1, opacity: 1, duration: 7.0, ease: "power2.out" }, s2)
  .fromTo(".galaxy-ring-2", { rotation: 0, scale: 0.5, opacity: 0 }, { rotation: -80, scale: 1, opacity: 0.9, duration: 7.0, ease: "power2.out" }, s2)
  .fromTo(".galaxy-chip", { scale: 0.7, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "back.out(1.5)" }, s2 + 0.6)
  .fromTo("#s2-phase-1 .knowledge-frame", { y: 30, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 1.0, ease: "power3.out" }, s2 + 0.25)
  .to("#s2-phase-1", { opacity: 0, scale: 1.06, duration: 0.55, ease: "power2.inOut" }, s2 + 7.1)
  // Phase 2: Dark Mood Shift right at ~24s ("Thế nhưng, mặt trái của nó...")
  .fromTo("#s2-phase-2", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, s2 + 7.3)
  .fromTo("#s2-phase-2 .scene-header", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" }, s2 + 7.45)
  .fromTo(".phone-mockup", { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.75, ease: "power3.out" }, s2 + 7.65)
  .fromTo("#trap-showcase", { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.75, ease: "power3.out" }, s2 + 7.65)
  .to(phoneTimeState, { mins: 255, duration: 14.5, ease: "none", onUpdate: updatePhoneClock }, s2 + 7.8)
  // Trap 1: "những video ngắn cuốn trôi hàng giờ ôn bài" (~26.8s = s2 + 10.3s)
  .fromTo("#trap-slide-1", { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }, s2 + 10.3)
  // Trap 2: "tin giả lan truyền chóng mặt" (~30.6s = s2 + 14.1s)
  .to("#phone-feed-track", { y: -250, duration: 0.8, ease: "power2.inOut" }, s2 + 13.9)
  .to("#trap-slide-1", { opacity: 0, duration: 0.4 }, s2 + 14.0)
  .fromTo("#trap-slide-2", { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.55, ease: "power2.out" }, s2 + 14.1)
  .to("#trap-showcase", { x: -8, duration: 0.06, repeat: 5, yoyo: true }, s2 + 14.15)
  // Trap 3: "áp lực đồng trang lứa" (~33.0s = s2 + 16.5s)
  .to("#phone-feed-track", { y: -500, duration: 0.8, ease: "power2.inOut" }, s2 + 16.3)
  .to("#trap-slide-2", { opacity: 0, duration: 0.4 }, s2 + 16.4)
  .fromTo("#trap-slide-3", { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.55, ease: "power2.out" }, s2 + 16.5)
  // Trap 4: "và bạo lực mạng âm thầm..." (~35.6s = s2 + 19.1s)
  .to("#phone-feed-track", { y: -710, duration: 0.8, ease: "power2.inOut" }, s2 + 18.9)
  .to("#trap-slide-3", { opacity: 0, duration: 0.4 }, s2 + 19.0)
  .fromTo("#trap-slide-4", { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }, s2 + 19.1)
  .to("#scene-2", { opacity: 0, x: -70, duration: 0.7, ease: "power2.inOut" }, s2 + 22.3);

// === SCENE 3: 3K RULE SEQUENTIAL CHAPTERS (39.5s -> 75.5s) ===
const s3 = VIDEO_CONFIG.scenes.rule3k.start;
tl.fromTo("#scene-3", { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.75, ease: "power3.out" }, s3)
  .fromTo("#scene-3 .scene-header", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, s3 + 0.25)
  // Opener 3K (0 -> 3.7s)
  .fromTo("#s3-opener .s3-opener-title", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, s3 + 0.3)
  .fromTo(".s3-mini-pill", { y: 20, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.22, ease: "back.out(1.4)" }, s3 + 0.9)
  .to("#s3-opener", { opacity: 0, scale: 1.04, duration: 0.5, ease: "power2.inOut" }, s3 + 3.2)
  // K1: Facebook Clone — Fake news + Red X stamp (3.7s -> 13.0s)
  .fromTo("#k-chap-1", { opacity: 0, x: 45 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, s3 + 3.7)
  .fromTo("#k1-fake-stamp", { opacity: 0, scale: 2.3, rotation: -18 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.5, ease: "back.out(1.7)" }, s3 + 6.2)
  .to("#k-chap-1 .fb-feed-card", { x: -6, duration: 0.05, repeat: 5, yoyo: true }, s3 + 6.25)
  .to("#k-chap-1", { opacity: 0, x: -45, duration: 0.55, ease: "power2.inOut" }, s3 + 12.5)
  // K2: TikTok Clone — Animated waves, timer, notification mute (13.0s -> 23.5s)
  .fromTo("#k-chap-2", { opacity: 0, x: 45 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, s3 + 13.0)
  .to(".tt-wave-bar", { height: 52, duration: 0.45, stagger: { each: 0.1, repeat: 14, yoyo: true }, ease: "sine.inOut" }, s3 + 13.3)
  .to("#k2-heart", { scale: 1.25, color: "#fe2c55", duration: 0.35, repeat: 6, yoyo: true, ease: "power1.inOut" }, s3 + 13.5)
  .to("#k2-dnd-knob", { x: 36, duration: 0.5, ease: "back.out(1.6)" }, s3 + 15.2)
  .to("#k2-notif-toast", { opacity: 0, y: -16, scale: 0.9, duration: 0.45, ease: "power2.in" }, s3 + 15.4)
  .to(".screentime-bar-fill", { width: "82%", duration: 5.5, ease: "power1.inOut" }, s3 + 14.5)
  .to("#k-chap-2", { opacity: 0, x: -45, duration: 0.55, ease: "power2.inOut" }, s3 + 23.0)
  // K3: Instagram Clone — 9A3 branding, heart pop, comment reveal (23.5s -> 35.2s)
  .fromTo("#k-chap-3", { opacity: 0, x: 45 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, s3 + 23.5)
  .fromTo(".shield-badge", { scale: 0.88, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, stagger: 0.35, ease: "back.out(1.4)" }, s3 + 24.5)
  .to("#k3-heart", { scale: 1.45, duration: 0.3, yoyo: true, repeat: 3, ease: "back.out(2)" }, s3 + 26.2)
  .fromTo("#k3-comment", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, s3 + 27.2)
  .to("#k3-msg-pill", { y: -8, duration: 0.8, yoyo: true, repeat: 3, ease: "sine.inOut" }, s3 + 28.0)
  .to("#scene-3", { opacity: 0, duration: 0.75, ease: "power2.inOut" }, s3 + 35.2);

// === SCENE 4: ACTION MESSAGE (75.5s -> 90.5s) ===
const s4 = VIDEO_CONFIG.scenes.action.start;
tl.fromTo("#scene-4", { opacity: 0, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" }, s4)
  .fromTo(".mosaic-tile", { y: 40, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.28, ease: "back.out(1.4)" }, s4 + 1.0)
  .fromTo(".action-quote", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" }, s4 + 3.2)
  .to("#scene-4", { opacity: 0, duration: 0.7, ease: "power2.inOut" }, s4 + 14.3);

// === SCENE 5: OUTRO (90.5s -> 100.0s) ===
const s5 = VIDEO_CONFIG.scenes.outro.start;
tl.fromTo("#scene-5", { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power2.out" }, s5)
  .fromTo(planetState, { camZ: 6.2, scale: 1.0, opacity: 0 }, { camZ: 8.6, scale: 0.75, opacity: 0.85, duration: 4.0, ease: "power2.out", onUpdate: updatePlanet }, s5)
  .fromTo(".outro-thanks", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, s5 + 0.6)
  .fromTo(".outro-credit", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.5)" }, s5 + 1.3)
  .fromTo(".outro-sub", { opacity: 0 }, { opacity: 1, duration: 0.8 }, s5 + 2.0)
  .to("#root", { opacity: 0.95, duration: 0.5 }, 99.5);

window.__timelines["main"] = tl;
tl.seek(0);
