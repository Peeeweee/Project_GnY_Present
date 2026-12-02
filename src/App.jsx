import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Grid,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { SLIDES } from './slides/slidesData';

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 90 : -90,
    rotateY: direction > 0 ? 12 : -12,
    scale: 0.96,
  }),
  center: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -90 : 90,
    rotateY: direction > 0 ? -12 : 12,
    scale: 0.96,
    transition: {
      duration: 0.32,
      ease: [0.4, 0, 1, 1],
    },
  }),
};

export default function App() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showNotes, setShowNotes] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const total = SLIDES.length;
  const current = SLIDES[index];

  const goTo = useCallback(
    (nextIdx) => {
      if (nextIdx < 0 || nextIdx >= total || nextIdx === index) return;
      setDirection(nextIdx > index ? 1 : -1);
      setIndex(nextIdx);
    },
    [index, total]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'iframe') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (e.key.toLowerCase() === 'n') {
        setShowNotes((v) => !v);
      } else if (e.key.toLowerCase() === 'o') {
        setShowOverview((v) => !v);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        setShowOverview(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [next, prev, toggleFullscreen]);

  const progress = ((index + 1) / total) * 100;

  return (
    <div className="deck-shell">
      {/* Subtle 3D perspective background */}
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow" aria-hidden="true" />

      {/* Top Presenter HUD */}
      <header className="deck-topbar">
        <div className="topbar-left">
          <span className="brand-dot" />
          <span className="brand-name">GRADO NI YANO</span>
          <span className="topbar-sep">/</span>
          <span className="part-tag">{current.part}</span>
        </div>

        <div className="topbar-right">
          <span className="speaker-pill">Speaker: {current.speaker}</span>
          <span className="slide-counter">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
      </header>

      {/* Main 3D Perspective Stage */}
      <main className="deck-stage">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section
            key={current.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="slide-frame"
          >
            {current.render()}
          </motion.section>
        </AnimatePresence>
      </main>

      {/* Speaker Notes Drawer (N) */}
      <AnimatePresence>
        {showNotes && (
          <motion.aside
            className="notes-drawer"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
          >
            <div className="notes-head">
              <span>
                SCRIPT NOTES · {current.speaker.toUpperCase()} ({current.duration})
              </span>
              <button type="button" className="icon-btn" onClick={() => setShowNotes(false)}>
                <X size={15} />
              </button>
            </div>
            <p className="notes-text">{current.script}</p>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Bottom Controls & Progress */}
      <footer className="deck-footer">
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />
        </div>

        <div className="footer-controls">
          <div className="footer-left">
            <button
              type="button"
              className={`hud-btn ${showNotes ? 'is-active' : ''}`}
              onClick={() => setShowNotes((v) => !v)}
              title="Toggle Speaker Script (N)"
            >
              <FileText size={14} />
              <span>Script (N)</span>
            </button>
            <button
              type="button"
              className={`hud-btn ${showOverview ? 'is-active' : ''}`}
              onClick={() => setShowOverview((v) => !v)}
              title="Slide Overview (O)"
            >
              <Grid size={14} />
              <span>Slides (O)</span>
            </button>
            <button
              type="button"
              className="hud-btn"
              onClick={toggleFullscreen}
              title="Fullscreen (F)"
            >
              {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          </div>

          <div className="footer-nav">
            <button
              type="button"
              className="nav-btn"
              onClick={prev}
              disabled={index === 0}
            >
              <ChevronLeft size={16} />
              <span>Prev</span>
            </button>
            <button
              type="button"
              className="nav-btn primary"
              onClick={next}
              disabled={index === total - 1}
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </footer>

      {/* Slide Overview Modal (O) */}
      <AnimatePresence>
        {showOverview && (
          <motion.div
            className="overview-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowOverview(false)}
          >
            <motion.div
              className="overview-modal"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="overview-head">
                <h3>Slide Overview ({total} slides)</h3>
                <button type="button" className="icon-btn" onClick={() => setShowOverview(false)}>
                  <X size={16} />
                </button>
              </div>
              <div className="overview-grid">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`overview-card ${idx === index ? 'is-current' : ''}`}
                    onClick={() => {
                      goTo(idx);
                      setShowOverview(false);
                    }}
                  >
                    <div className="ov-top">
                      <span className="ov-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="ov-speaker">{s.speaker}</span>
                    </div>
                    <div className="ov-title">{s.title}</div>
                    <div className="ov-part">{s.part}</div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
