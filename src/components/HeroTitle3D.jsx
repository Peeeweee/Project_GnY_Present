import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Globe, Layers, Award } from 'lucide-react';
import GradoLogo from './GradoLogo';
import TiltCard3D from './TiltCard3D';

/**
 * Supercharged 3D Animated Hero Title Stage for Slide 2
 * Features mouse-reactive 3D camera parallax, gyroscopic 3D orbital rings,
 * floating 3D satellite glass cards, and kinetic 3D title flip-in.
 */
export default function HeroTitle3D() {
  const [cam, setCam] = useState({ rx: 4, ry: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setCam({ rx: -py * 12, ry: px * 16 });
  };

  return (
    <div
      className="hero3d-viewport"
      onMouseMove={handleMove}
      onMouseLeave={() => setCam({ rx: 4, ry: 0 })}
    >
      {/* 3D Perspective Camera Rig */}
      <motion.div
        className="hero3d-camera"
        animate={{ rotateX: cam.rx, rotateY: cam.ry }}
        transition={{ type: 'spring', stiffness: 110, damping: 18 }}
      >
        {/* Gyroscopic 3D Orbital Rings */}
        <motion.div
          className="gyro-ring ring-outer"
          animate={{ rotateX: [68, 72, 68], rotateZ: [0, 360] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        />
        <motion.div
          className="gyro-ring ring-mid"
          animate={{ rotateY: [58, 66, 58], rotateZ: [360, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        />
        <motion.div
          className="gyro-ring ring-inner"
          animate={{ rotateX: [-52, -46, -52], rotateZ: [0, 360] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        />

        {/* Floating 3D Satellite Cards */}
        <motion.div
          className="sat-3d sat-tl"
          initial={{ opacity: 0, x: -40, z: -40 }}
          animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
          transition={{ opacity: { duration: 0.6, delay: 0.25 }, y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' } }}
        >
          <Award size={15} className="text-crimson" />
          <div>
            <strong>1.00 — 1.75</strong>
            <span>Dean&apos;s List Engine</span>
          </div>
        </motion.div>

        <motion.div
          className="sat-3d sat-tr"
          initial={{ opacity: 0, x: 40, z: -40 }}
          animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
          transition={{ opacity: { duration: 0.6, delay: 0.35 }, y: { duration: 4.6, repeat: Infinity, ease: 'easeInOut' } }}
        >
          <Layers size={15} className="text-crimson" />
          <div>
            <strong>3-Tier Docker</strong>
            <span>React · Node · Postgres</span>
          </div>
        </motion.div>

        <motion.div
          className="sat-3d sat-bl"
          initial={{ opacity: 0, x: -40, z: -40 }}
          animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
          transition={{ opacity: { duration: 0.6, delay: 0.45 }, y: { duration: 3.9, repeat: Infinity, ease: 'easeInOut' } }}
        >
          <ShieldCheck size={15} className="text-crimson" />
          <div>
            <strong>4 Campuses</strong>
            <span>71 Programs · 1,475 Subjects</span>
          </div>
        </motion.div>

        <motion.div
          className="sat-3d sat-br"
          initial={{ opacity: 0, x: 40, z: -40 }}
          animate={{ opacity: 1, x: 0, y: [0, -9, 0] }}
          transition={{ opacity: { duration: 0.6, delay: 0.55 }, y: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' } }}
        >
          <Globe size={15} className="text-crimson" />
          <div>
            <strong>Tailscale Funnel</strong>
            <span>Public HTTPS · Zero Ports</span>
          </div>
        </motion.div>

        {/* Center 3D Extruded Logo Medallion */}
        <motion.div
          className="hero3d-medallion"
          initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
          animate={{ opacity: 1, scale: 1, rotateY: [-8, 8, -8], y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.55 },
            scale: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            rotateY: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
            y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <div className="medallion-glow" aria-hidden="true" />
          <div className="medallion-plate">
            <GradoLogo />
          </div>
        </motion.div>

        {/* Eyebrow */}
        <motion.div
          className="hero-pill hero3d-pill"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.45 }}
        >
          <span>ICE 415 · Cloud Computing · Final Deployment</span>
        </motion.div>

        {/* 3D Flip-in Title */}
        <motion.h1
          className="hero-title hero3d-title"
          initial={{ opacity: 0, rotateX: 48, y: 26 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ delay: 0.24, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          Grado ni <span className="crimson-shimmer">Yano.</span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.5 }}
        >
          A Self-Hosted, Three-Tier Cloud GWA Calculator built for the entire USeP community.
        </motion.p>

        <motion.div
          className="campus-row"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.45 }}
        >
          {['Obrero', 'Mintal', 'Tagum-Mabini', 'Malabog'].map((c) => (
            <span key={c} className="campus-chip">
              {c}
            </span>
          ))}
        </motion.div>

        {/* 3D Tilt Speaker Cards */}
        <div className="speaker-strip hero3d-speakers">
          <TiltCard3D className="speaker-card accent-top" delay={0.48}>
            <span className="sp-part">01 · Overview &amp; Architecture</span>
            <strong>John Renan Labay</strong>
          </TiltCard3D>
          <TiltCard3D className="speaker-card accent-top" delay={0.55}>
            <span className="sp-part">02 · Home Server &amp; Network</span>
            <strong>Kent Paulo Delgado</strong>
          </TiltCard3D>
          <TiltCard3D className="speaker-card accent-top" delay={0.62}>
            <span className="sp-part">03 · Live Cloud Demo</span>
            <strong>Earl Josh Delgado</strong>
          </TiltCard3D>
        </div>
      </motion.div>
    </div>
  );
}
