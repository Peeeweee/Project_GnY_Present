import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Grid,
  Maximize2,
  Minimize2,
  Box,
  X,
} from 'lucide-react';
import { SLIDES } from './slides/slidesData';
import GradoLogo from './components/GradoLogo';

const TRANSITION_PRESETS = {
  cube: {
    label: '3D Cube',
    enter: (dir) => ({
      opacity: 0,
      x: dir > 0 ? 180 : -180,
      rotateY: dir > 0 ? 38 : -38,
      scale: 0.88,
    }),
    center: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir > 0 ? -180 : 180,
      rotateY: dir > 0 ? -38 : 38,
      scale: 0.88,
      transition: { duration: 0.36, ease: [0.4, 0, 1, 1] },
    }),
  },
  depth: {
    label: '3D Flip',
    enter: (dir) => ({
      opacity: 0,
      y: dir > 0 ? 70 : -70,
      rotateX: dir > 0 ? -20 : 20,
      scale: 0.9,
    }),
    center: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir) => ({
      opacity: 0,
      y: dir > 0 ? -70 : 70,
      rotateX: dir > 0 ? 20 : -20,
      scale: 0.9,
      transition: { duration: 0.34, ease: [0.4, 0, 1, 1] },
    }),
  },
  glide: {
    label: '3D Glide',
    enter: (dir) => ({
      opacity: 0,
      x: dir > 0 ? 110 : -110,
      rotateY: dir > 0 ? 14 : -14,
      scale: 0.96,
    }),
    center: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir > 0 ? -110 : 110,
      rotateY: dir > 0 ? -14 : 14,
      scale: 0.96,
      transition: { duration: 0.3, ease: [0.4, 0, 1, 1] },
    }),
  },
};

const PRESET_ORDER = ['cube', 'depth', 'glide'];

export default function App() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showNotes, setShowNotes] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [transitionMode, setTransitionMode] = useState('cube');

  const total = SLIDES.length;
  const current = SLIDES[index];
  const activeVariants = TRANSITION_PRESETS[transitionMode];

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

  const cycleTransition = () => {
    setTransitionMode((curr) => {
      const i = PRESET_ORDER.indexOf(curr);
      return PRESET_ORDER[(i + 1) % PRESET_ORDER.length];
    });
  };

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
  const isBlack = Boolean(current.isBlackScreen);

  return (
    <div
      className={`deck-shell ${isBlack ? 'is-black-screen' : ''}`}
      onClick={isBlack ? next : undefined}
    >
      {/* Minimalist Swiss 3D Atmosphere */}
      {!isBlack && <div className="bg-mist" aria-hidden="true" />}
      {!isBlack && <div className="bg-swiss-grid" aria-hidden="true" />}

      {/* Redesigned Floating Minimalist Header */}
      {!isBlack && (
        <header className="deck-topbar">
          <div className="topbar-inner">
            <div className="topbar-left">
              <GradoLogo className="topbar-logo" />
              <div className="topbar-brand-text">
                <span className="brand-name">
                  Grado ni <span className="text-crimson">Yano</span>
                </span>
                <span className="part-tag">{current.part}</span>
              </div>
            </div>

            <div className="topbar-right">
              <div className="topbar-capsule">
                <span className="live-pulse-dot" />
                <span className="speaker-label">{current.speaker}</span>
                <span className="capsule-div" />
                <span className="slide-counter">
                  {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main 3D Perspective Stage */}
      <main className="deck-stage">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section
            key={current.id}
            custom={direction}
            variants={activeVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="slide-frame"
          >
            {current.render()}
          </motion.section>
        </AnimatePresence>
      </main>

      {/* Speaker Script Drawer (N) */}
      <AnimatePresence>
        {showNotes && (
          <motion.aside
            className="notes-drawer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <div className="notes-head">
              <span>
                SPEAKER SCRIPT · {current.speaker.toUpperCase()} ({current.duration})
              </span>
              <button type="button" className="icon-btn" onClick={() => setShowNotes(false)}>
                <X size={15} />
              </button>
            </div>
            <p className="notes-text">{current.script}</p>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Redesigned Floating Glass Dock Footer (hidden on black curtain) */}
      {!isBlack && (
        <footer className="deck-footer">
        <div className="dock-shell">
          <div className="dock-progress">
            <motion.div
              className="progress-fill"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="dock-row">
            <div className="footer-left">
              <button
                type="button"
                className={`dock-btn ${showNotes ? 'is-active' : ''}`}
                onClick={() => setShowNotes((v) => !v)}
                title="Toggle Speaker Script (N)"
              >
                <FileText size={14} />
                <span>Script</span>
              </button>
              <button
                type="button"
                className={`dock-btn ${showOverview ? 'is-active' : ''}`}
                onClick={() => setShowOverview((v) => !v)}
                title="Slide Overview (O)"
              >
                <Grid size={14} />
                <span>Overview</span>
              </button>
              <button
                type="button"
                className="dock-btn"
                onClick={cycleTransition}
                title="Switch 3D Transition Style"
              >
                <Box size={14} />
                <span>{TRANSITION_PRESETS[transitionMode].label}</span>
              </button>
              <button
                type="button"
                className="dock-btn icon-only"
                onClick={toggleFullscreen}
                title="Fullscreen (F)"
              >
                {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </button>
            </div>

            <div className="dock-nav-group">
              <button
                type="button"
                className="dock-nav-btn"
                onClick={prev}
                disabled={index === 0}
              >
                <ChevronLeft size={15} />
                <span>Prev</span>
              </button>
              <button
                type="button"
                className="dock-nav-btn primary"
                onClick={next}
                disabled={index === total - 1}
              >
                <span>Next</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </footer>
      )}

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
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="overview-head">
                <h3>All Slides ({total})</h3>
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
