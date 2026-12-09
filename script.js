/* ============ VARIABLES PERSONNALISABLES ============ */
:root {
  --primary: #ff006e;
  --secondary: #8338ec;
  --accent: #3a86ff;
  --bg: #0a0a0a;
  --text: #ffffff;
}

/* ============ RESET ============ */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  cursor: none;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Arial', sans-serif;
  background: var(--bg);
  color: var(--text);
  overflow-x: hidden;
  min-height: 100vh;
}

/* ============ CURSEUR PERSONNALISÉ ============ */
.cursor, .cursor-follower {
  position: fixed;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;
  transition: transform 0.1s;
}
.cursor {
  width: 10px;
  height: 10px;
  background: var(--primary);
  transform: translate(-50%, -50%);
}
.cursor-follower {
  width: 40px;
  height: 40px;
  border: 2px solid var(--secondary);
  transform: translate(-50%, -50%);
  transition: transform 0.3s ease-out, width 0.3s, height 0.3s;
}
.cursor-follower.hover {
  width: 80px;
  height: 80px;
  background: rgba(255, 0, 110, 0.2);
}

/* ============ CANVAS PARTICULES ============ */
#particles {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
}

/* ============ BOUTON AUDIO ============ */
#audio-toggle {
  position: fixed;
  top: 20px;
  right: 20px;
  width: 55px;
  height: 55px;
  border-radius: 50%;
  border: 2px solid var(--primary);
  background: rgba(0,0,0,0.6);
  color: var(--primary);
  font-size: 22px;
  z-index: 1000;
  backdrop-filter: blur(10px);
  transition: all 0.3s;
  animation: pulse 2s infinite;
}
#audio-toggle:hover {
  transform: scale(1.15) rotate(15deg);
  box-shadow: 0 0 30px var(--primary);
}
#audio-toggle.active {
  animation: pulse 1s infinite;
}
@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 var(--primary); }
  50% { box-shadow: 0 0 0 15px transparent; }
}

/* ============ PANNEAU COULEURS ============ */
#color-panel {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: rgba(10,10,10,0.9);
  backdrop-filter: blur(20px);
  padding: 20px;
  border-radius: 15px;
  border: 1px solid var(--primary);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 200px;
  transition: all 0.4s;
  transform-origin: bottom right;
}
#color-panel:hover {
  box-shadow: 0 0 40px var(--primary);
}
#color-panel h3 {
  font-size: 14px;
  color: var(--primary);
  letter-spacing: 2px;
}
#color-panel label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  gap: 10px;
}
#color-panel input[type="color"] {
  width: 40px;
  height: 30px;
  border: none;
  border-radius: 6px;
  background: none;
  cursor: pointer;
}
#color-panel button {
  padding: 8px;
  border: 1px solid var(--secondary);
  background: transparent;
  color: var(--text);
  border-radius: 8px;
  font-size: 12px;
  transition: all 0.3s;
}
#color-panel button:hover {
  background: var(--secondary);
  transform: scale(1.05);
}

/* ============ HERO ============ */
.hero {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  background: radial-gradient(circle at center, rgba(255,0,110,0.15), transparent 70%);
}

.hero h1 {
  font-size: clamp(3rem, 12vw, 10rem);
  font-weight: 900;
  letter-spacing: 5px;
  position: relative;
}

/* Effet GLITCH */
.glitch {
  position: relative;
  color: var(--text);
  text-shadow: 
    0 0 20px var(--primary),
    0 0 40px var(--secondary);
  animation: glitch-skew 3s infinite;
}
.glitch::before,
.glitch::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
.glitch::before {
  color: var(--primary);
  animation: glitch-1 2s infinite linear alternate-reverse;
  clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
}
.glitch::after {
  color: var(--accent);
  animation: glitch-2 2s infinite linear alternate-reverse;
  clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
}
@keyframes glitch-1 {
  0%, 100% { transform: translate(0); }
  20% { transform: translate(-3px, 2px); }
  40% { transform: translate(-3px, -2px); }
  60% { transform: translate(3px, 2px); }
  80% { transform: translate(3px, -2px); }
}
@keyframes glitch-2 {
  0%, 100% { transform: translate(0); }
  20% { transform: translate(3px, -2px); }
  40% { transform: translate(3px, 2px); }
  60% { transform: translate(-3px, -2px); }
  80% { transform: translate(-3px, 2px); }
}
@keyframes glitch-skew {
  0%, 90%, 100% { transform: skew(0deg); }
  92% { transform: skew(2deg); }
  94% { transform: skew(-1deg); }
  96% { transform: skew(3deg); }
}

.subtitle {
  font-size: 1.2rem;
  margin-top: 20px;
  letter-spacing: 8px;
  color: var(--secondary);
  animation: fadeUp 1.5s ease-out;
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Scroll indicator */
.scroll-indicator {
  position: absolute;
  bottom: 40px;
  display: flex;
  gap: 8px;
}
.scroll-indicator span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--primary);
  animation: bounce 1.4s infinite;
}
.scroll-indicator span:nth-child(2) { animation-delay: 0.2s; }
.scroll-indicator span:nth-child(3) { animation-delay: 0.4s; }
@keyframes bounce {
  0%, 100% { transform: translateY(0); opacity: 0.5; }
  50% { transform: translateY(-15px); opacity: 1; }
}

/* ============ SECTIONS ============ */
section {
  padding: 100px 10%;
  position: relative;
}

.section-title {
  font-size: clamp(2rem, 5vw, 4rem);
  margin-bottom: 40px;
  text-align: center;
  background: linear-gradient(90deg, var(--primary), var(--secondary), var(--accent));
  background-size: 300% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 4s linear infinite;
}
@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  100% { background-position: 300% 50%; }
}

/* ============ REVEAL ANIMATION ============ */
.reveal {
  opacity: 0;
  transform: translateY(60px);
  transition: opacity 1s, transform 1s;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ============ PROJETS GRID ============ */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin-top: 40px;
}

.card {
  background: linear-gradient(135deg, rgba(255,0,110,0.1), rgba(131,56,236,0.1));
  border: 2px solid transparent;
  border-radius: 20px;
  padding: 40px 25px;
  position: relative;
  overflow: hidden;
  transition: transform 0.4s, box-shadow 0.4s;
  transform-style: preserve-3d;
}
.card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 20px;
  padding: 2px;
  background: linear-gradient(135deg, var(--primary), var(--secondary), var(--accent));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
          mask-composite: exclude;
  opacity: 0.5;
  transition: opacity 0.4s;
}
.card:hover {
  transform: translateY(-15px) scale(1.03);
  box-shadow: 0 20px 60px rgba(255,0,110,0.4);
}
.card:hover::before {
  opacity: 1;
  animation: rotateBorder 3s linear infinite;
}
@keyframes rotateBorder {
  to { filter: hue-rotate(360deg); }
}

.card h3 {
  font-size: 1.6rem;
  margin-bottom: 10px;
  color: var(--primary);
}

/* ============ BOUTON MAGNÉTIQUE ============ */
.magnetic-btn {
  display: inline-block;
  padding: 20px 50px;
  border: 2px solid var(--primary);
  border-radius: 50px;
  color: var(--text);
  text-decoration: none;
  font-size: 1.2rem;
  letter-spacing: 4px;
  position: relative;
  overflow: hidden;
  transition: all 0.4s;
}
.magnetic-btn::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: var(--primary);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width 0.5s, height 0.5s;
  z-index: -1;
}
.magnetic-btn:hover::before {
  width: 400px;
  height: 400px;
}
.magnetic-btn:hover {
  color: #000;
  box-shadow: 0 0 40px var(--primary);
}

/* ============ RESPONSIVE ============ */
@media (max-width: 768px) {
  body { cursor: auto; }
  .cursor, .cursor-follower { display: none; }
  #color-panel { padding: 12px; min-width: 160px; font-size: 10px; }
  section { padding: 60px 5%; }
}