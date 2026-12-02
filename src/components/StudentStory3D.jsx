import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, MousePointer2, CheckCircle2, HelpCircle, Calculator } from 'lucide-react';

/**
 * 3D Clay-Shaded USeP Student Character SVG
 * Moods: 'struggling' | 'portal' | 'confused' | 'happy' | 'waving'
 */
export function StudentAvatar3D({ mood = 'happy', size = 148 }) {
  const isStressed = mood === 'struggling' || mood === 'confused';
  const isHappy = mood === 'happy' || mood === 'waving';

  return (
    <motion.div
      className="student-3d-rig"
      animate={{
        y: isStressed ? [0, -3, 0, -2, 0] : [0, -7, 0],
        rotateZ: mood === 'confused' ? [-2, 3, -2] : mood === 'waving' ? [0, 2, 0] : 0,
      }}
      transition={{ duration: isStressed ? 2.4 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`USeP student ${mood}`}
      >
        <defs>
          <radialGradient id="skin3d" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#ffe5d0" />
            <stop offset="65%" stopColor="#f4c5a3" />
            <stop offset="100%" stopColor="#d99c77" />
          </radialGradient>
          <radialGradient id="hair3d" cx="35%" cy="25%" r="70%">
            <stop offset="0%" stopColor="#3f3f46" />
            <stop offset="70%" stopColor="#1c1c21" />
            <stop offset="100%" stopColor="#09090b" />
          </radialGradient>
          <linearGradient id="hoodie3d" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="55%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#651010" />
          </linearGradient>
          <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(153, 27, 27, 0.22)" />
            <stop offset="100%" stopColor="rgba(153, 27, 27, 0)" />
          </radialGradient>
        </defs>

        {/* Ground 3D Shadow */}
        <ellipse cx="100" cy="186" rx="54" ry="10" fill="url(#floorShadow)" />

        {/* Torso / USeP Maroon Hoodie */}
        <path
          d="M46 176 C46 138, 68 124, 100 124 C132 124, 154 138, 154 176 Z"
          fill="url(#hoodie3d)"
        />
        {/* White Lanyard / Collar Detail */}
        <path d="M84 126 L100 152 L116 126" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
        <rect x="93" y="152" width="14" height="18" rx="3" fill="#ffffff" opacity="0.95" />
        <rect x="96" y="156" width="8" height="4" rx="1" fill="#b91c1c" />

        {/* Waving or Thinking Arm */}
        {mood === 'waving' && (
          <motion.g
            style={{ originX: '144px', originY: '146px' }}
            animate={{ rotate: [0, -18, 6, -16, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M144 146 C164 136, 174 114, 170 96" stroke="url(#hoodie3d)" strokeWidth="16" strokeLinecap="round" />
            <circle cx="170" cy="92" r="10" fill="url(#skin3d)" />
          </motion.g>
        )}

        {mood === 'struggling' && (
          <motion.g
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            <path d="M56 146 C42 130, 44 106, 58 92" stroke="url(#hoodie3d)" strokeWidth="14" strokeLinecap="round" />
            <circle cx="61" cy="88" r="9" fill="url(#skin3d)" />
          </motion.g>
        )}

        {/* Neck */}
        <rect x="90" y="110" width="20" height="20" rx="8" fill="url(#skin3d)" />

        {/* Ears */}
        <circle cx="58" cy="84" r="9" fill="url(#skin3d)" />
        <circle cx="142" cy="84" r="9" fill="url(#skin3d)" />

        {/* 3D Head Sphere */}
        <ellipse cx="100" cy="80" rx="42" ry="44" fill="url(#skin3d)" />

        {/* Hair Cap */}
        <path
          d="M56 76 C55 44, 74 30, 102 30 C130 30, 146 46, 144 76 C136 58, 122 52, 104 54 C84 56, 68 58, 56 76 Z"
          fill="url(#hair3d)"
        />

        {/* Eyebrows */}
        {isStressed ? (
          <>
            <path d="M74 68 L88 73" stroke="#27272a" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M126 68 L112 73" stroke="#27272a" strokeWidth="3.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M74 69 Q81 65 88 69" stroke="#27272a" strokeWidth="3" strokeLinecap="round" />
            <path d="M112 69 Q119 65 126 69" stroke="#27272a" strokeWidth="3" strokeLinecap="round" />
          </>
        )}

        {/* Eyes */}
        <ellipse cx="82" cy="82" rx="4.5" ry="5.5" fill="#18181b" />
        <circle cx="83.5" cy="80" r="1.6" fill="#ffffff" />
        <ellipse cx="118" cy="82" rx="4.5" ry="5.5" fill="#18181b" />
        <circle cx="119.5" cy="80" r="1.6" fill="#ffffff" />

        {/* Soft Cheek Blush */}
        <ellipse cx="70" cy="92" rx="7" ry="4" fill="#ef4444" opacity="0.16" />
        <ellipse cx="130" cy="92" rx="7" ry="4" fill="#ef4444" opacity="0.16" />

        {/* Mouth */}
        {isHappy && (
          <path d="M88 99 Q100 111 112 99" stroke="#7f1d1d" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        )}
        {mood === 'portal' && (
          <path d="M91 102 L109 102" stroke="#52525b" strokeWidth="3.2" strokeLinecap="round" />
        )}
        {mood === 'struggling' && (
          <path d="M90 105 Q100 98 110 105" stroke="#7f1d1d" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        )}
        {mood === 'confused' && (
          <path d="M91 103 Q96 99 100 103 T109 103" stroke="#7f1d1d" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        )}
      </svg>
    </motion.div>
  );
}

const STORY_SCENES = [
  {
    id: 'manual',
    step: '01',
    label: 'Manual Solving',
    mood: 'struggling',
    speaker: 'USeP Student',
    dialogue: '"Wait... 1.25 × 3 + 1.75 × 3... did I divide by 18 or 21 units?!"',
    caption: 'Computing weighted averages by hand is slow and easy to mess up.',
  },
  {
    id: 'portal',
    step: '02',
    label: 'USeP Portal',
    mood: 'portal',
    speaker: 'USeP Student',
    dialogue: '"The USeP Portal shows my grades, but where is my GWA and Dean\'s List status?"',
    caption: 'Raw portal grades don’t compute GWA or honor standing automatically.',
  },
  {
    id: 'confused',
    step: '03',
    label: 'Confused',
    mood: 'confused',
    speaker: 'USeP Student',
    dialogue: '"If I drop a subject, am I still Dean\'s List? What about my prerequisites?"',
    caption: 'Irregular loads, DRP rules, and 1.75 honor cutoffs get confusing fast.',
  },
  {
    id: 'solved',
    step: '04',
    label: 'Grado ni Yano',
    mood: 'happy',
    speaker: 'USeP Student',
    dialogue: '"Done in seconds! 1.3889 — Dean\'s Lister, verified and saved to Cloud DB!"',
    caption: 'Official USeP rules across all 4 campuses—instant, accurate, and saved.',
  },
];

/**
 * Interactive 4-Scene 3D Animated Storyboard for Slide 2
 */
export function StudentStoryScene() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return undefined;
    const t = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % STORY_SCENES.length);
    }, 4200);
    return () => clearInterval(t);
  }, [playing]);

  const scene = STORY_SCENES[sceneIdx];

  return (
    <div className="story-stage-card">
      {/* Top Scene Timeline Tabs */}
      <div className="story-tabs">
        {STORY_SCENES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            className={`story-tab ${idx === sceneIdx ? 'is-active' : ''}`}
            onClick={() => {
              setSceneIdx(idx);
              setPlaying(false);
            }}
          >
            <span className="story-tab-num">{s.step}</span>
            <span>{s.label}</span>
          </button>
        ))}
        <button
          type="button"
          className="story-play-btn"
          onClick={() => setPlaying((p) => !p)}
          title={playing ? 'Pause story' : 'Auto-play story'}
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
        </button>
      </div>

      {/* Main 3D Animated Stage */}
      <div className="story-canvas">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            className="story-scene-inner"
            initial={{ opacity: 0, rotateY: 16, scale: 0.96 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: -16, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Left: 3D Student + Dialogue Bubble */}
            <div className="story-character-col">
              <motion.div
                className={`speech-bubble ${scene.id === 'solved' ? 'is-solved' : ''}`}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.12 }}
              >
                <span className="speech-who">{scene.speaker}</span>
                <p>{scene.dialogue}</p>
              </motion.div>
              <StudentAvatar3D mood={scene.mood} size={142} />
            </div>

            {/* Right: 3D Floating Scene Props */}
            <div className="story-prop-col">
              {scene.id === 'manual' && (
                <div className="prop-3d-cluster">
                  <motion.div
                    className="prop-card calc-prop"
                    animate={{ rotateY: [-8, -2, -8], y: [0, -6, 0] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <div className="prop-head">
                      <Calculator size={14} className="text-crimson" />
                      <span>Manual Scratchpad</span>
                    </div>
                    <div className="math-line">1.25 × 3 = 3.75</div>
                    <div className="math-line">1.75 × 3 = 5.25</div>
                    <div className="math-line">2.00 × 2 = 4.00</div>
                    <div className="math-err">÷ 18 or 21 units???</div>
                  </motion.div>
                </div>
              )}

              {scene.id === 'portal' && (
                <div className="prop-3d-cluster">
                  <motion.div
                    className="prop-card portal-prop"
                    initial={{ rotateY: -14, rotateX: 8 }}
                    animate={{ rotateY: [-12, -6, -12], rotateX: [6, 3, 6] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <div className="portal-bar">
                      <span className="portal-dot" />
                      <span>portal.usep.edu.ph · Grades</span>
                    </div>
                    <div className="portal-row">
                      <span>CS 226 · Data Analytics</span>
                      <strong>1.50</strong>
                    </div>
                    <div className="portal-row is-hovered">
                      <span>CS 227 · Automata Theory</span>
                      <strong>1.25</strong>
                    </div>
                    <div className="portal-row">
                      <span>GE 217 · STS</span>
                      <strong>1.75</strong>
                    </div>
                    <div className="portal-missing">GWA &amp; Dean&apos;s List: Not shown</div>

                    {/* Animated Hovering Cursor */}
                    <motion.div
                      className="portal-cursor"
                      animate={{ x: [20, 120, 80, 150, 20], y: [30, 62, 95, 128, 30] }}
                      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <MousePointer2 size={18} fill="#b91c1c" color="#ffffff" />
                    </motion.div>
                  </motion.div>
                </div>
              )}

              {scene.id === 'confused' && (
                <div className="prop-3d-cluster confused-cluster">
                  {[
                    { text: 'Min 18 units?', x: -12, y: -8, delay: 0 },
                    { text: 'Dropped (DRP)?', x: 18, y: 4, delay: 0.15 },
                    { text: '1.75 Cutoff?', x: -8, y: 10, delay: 0.3 },
                    { text: 'Pre-req blocked?', x: 14, y: -4, delay: 0.45 },
                  ].map((q) => (
                    <motion.div
                      key={q.text}
                      className="confused-pill"
                      animate={{ y: [q.y, q.y - 8, q.y], rotate: [-2, 2, -2] }}
                      transition={{ duration: 2.6, delay: q.delay, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <HelpCircle size={13} className="text-crimson" />
                      <span>{q.text}</span>
                    </motion.div>
                  ))}
                </div>
              )}

              {scene.id === 'solved' && (
                <div className="prop-3d-cluster">
                  <motion.div
                    className="prop-card solved-prop"
                    initial={{ scale: 0.9, rotateY: 14 }}
                    animate={{ scale: 1, rotateY: [-6, 4, -6], y: [0, -6, 0] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <div className="solved-head">
                      <img src="./logo.svg" alt="Grado ni Yano" className="solved-logo" />
                      <div>
                        <strong>Grado ni Yano</strong>
                        <span>All 4 USeP Campuses</span>
                      </div>
                    </div>
                    <div className="solved-gwa">1.3889</div>
                    <div className="solved-badge">
                      <CheckCircle2 size={14} />
                      <span>DEAN&apos;S LISTER · SAVED TO CLOUD DB</span>
                    </div>
                  </motion.div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Story Caption */}
      <div className="story-caption">{scene.caption}</div>
    </div>
  );
}

/**
 * 3D Waving Student Scene for Closing Slide (Slide 14)
 */
export function ClosingStudent3D() {
  return (
    <div className="closing-3d-stage">
      <div className="closing-student-wrap">
        <motion.div
          className="speech-bubble is-solved closing-bubble"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <span className="speech-who">USePian</span>
          <p>&quot;Thank you for watching! Try Grado ni Yano anytime, anywhere.&quot;</p>
        </motion.div>
        <StudentAvatar3D mood="waving" size={146} />
      </div>

      <motion.div
        className="closing-float-card"
        animate={{ y: [0, -8, 0], rotateY: [-10, -4, -10], rotateX: [6, 2, 6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img src="./logo.svg" alt="Grado ni Yano" className="closing-card-logo" />
        <div className="closing-card-gwa">1.2500</div>
        <div className="closing-card-pill">UNIVERSITY SCHOLAR</div>
      </motion.div>
    </div>
  );
}
