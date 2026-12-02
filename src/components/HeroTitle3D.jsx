import { useState } from 'react';
import { motion } from 'framer-motion';
import GradoLogo from './GradoLogo';

/**
 * Editorial Asymmetric Title Slide with a single 3D layered product mockup
 * (no AI-style corner pills, rings, or gradient text).
 */
export default function HeroTitle3D() {
  const [tilt, setTilt] = useState({ rx: 8, ry: -14 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: 8 - py * 14, ry: -14 + px * 18 });
  };

  return (
    <div className="editorial-hero">
      {/* Left: Pure Swiss Editorial Typography */}
      <div className="ed-left">
        <motion.div
          className="ed-kicker"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          ICE 415 · Cloud Computing
        </motion.div>

        <motion.h1
          className="ed-title"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          Grado ni
          <br />
          <span className="text-crimson">Yano</span>
        </motion.h1>

        <motion.p
          className="ed-sub"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
        >
          A self-hosted cloud GWA calculator built for the University of Southeastern Philippines.
        </motion.p>

        <motion.div
          className="ed-rule"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.div
          className="ed-meta"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
        >
          <div>
            <span className="ed-meta-label">Presenters</span>
            <p className="ed-meta-val">
              John Renan Labay · Kent Paulo Delgado · Earl Josh Delgado
            </p>
          </div>
          <div>
            <span className="ed-meta-label">Campuses</span>
            <p className="ed-meta-val">Obrero · Mintal · Tagum-Mabini · Malabog</p>
          </div>
        </motion.div>
      </div>

      {/* Right: Single 3D Layered Product Showcase */}
      <div
        className="ed-right"
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: 8, ry: -14 })}
      >
        <motion.div
          className="mockup-3d-rig"
          initial={{ opacity: 0, rotateY: -28, rotateX: 14, y: 24 }}
          animate={{ opacity: 1, rotateX: tilt.rx, rotateY: tilt.ry, y: 0 }}
          transition={{
            opacity: { duration: 0.55, delay: 0.14 },
            y: { duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] },
            rotateX: { type: 'spring', stiffness: 120, damping: 18 },
            rotateY: { type: 'spring', stiffness: 120, damping: 18 },
          }}
        >
          {/* Back shadow plate for real 3D thickness */}
          <div className="mockup-depth-back" aria-hidden="true" />

          {/* Main Product Card */}
          <div className="mockup-window">
            <div className="mockup-header">
              <GradoLogo className="mockup-logo" />
              <div>
                <div className="mockup-app-name">Report of Grades</div>
                <div className="mockup-app-sub">BS Computer Science · Obrero Campus</div>
              </div>
              <span className="mockup-cloud-tag">Cloud DB</span>
            </div>

            <div className="mockup-table">
              <div className="mockup-row head">
                <span>CODE</span>
                <span>SUBJECT</span>
                <span>FINAL</span>
              </div>
              <div className="mockup-row">
                <strong>CS 226</strong>
                <span>Data Analytics</span>
                <span className="m-grade">1.25</span>
              </div>
              <div className="mockup-row">
                <strong>CS 227</strong>
                <span>Automata Theory</span>
                <span className="m-grade">1.50</span>
              </div>
              <div className="mockup-row">
                <strong>CS 228</strong>
                <span>Artificial Intelligence</span>
                <span className="m-grade">1.25</span>
              </div>
              <div className="mockup-row">
                <strong>GE 217</strong>
                <span>Science, Tech &amp; Society</span>
                <span className="m-grade">1.50</span>
              </div>
            </div>
          </div>

          {/* Floating Front 3D GWA Result Layer (popped forward in Z) */}
          <motion.div
            className="mockup-float-result"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="mf-label">SEMESTER GWA</span>
            <div className="mf-value">1.3750</div>
            <span className="mf-status">DEAN&apos;S LISTER</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
