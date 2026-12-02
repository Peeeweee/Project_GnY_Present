import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Layers,
  Server,
  Database,
  Play,
  ShieldCheck,
  ShieldAlert,
  Globe,
  HardDrive,
  RotateCw,
  CheckCircle2,
  Lock,
  Wifi,
  ArrowRight,
  Cpu,
} from 'lucide-react';
import AnimatedTerminal from './AnimatedTerminal';

/* ============================================================================
 * 1. SLIDE 4 — Horizontal 3-Tier Interactive Request Simulator
 * ============================================================================ */
export function InteractiveThreeTier() {
  const [activeStep, setActiveStep] = useState(-1);
  const [running, setRunning] = useState(false);

  const runSimulation = () => {
    if (running) return;
    setRunning(true);
    setActiveStep(0);
    setTimeout(() => setActiveStep(1), 900);
    setTimeout(() => setActiveStep(2), 1800);
    setTimeout(() => {
      setActiveStep(3);
      setRunning(false);
    }, 2700);
  };

  const tiers = [
    {
      num: 'TIER 01',
      title: 'React 19 + Vite 7',
      role: 'Browser Frontend',
      icon: Layers,
      detail: 'Computes USeP GWA, checks Dean’s List & irregular prerequisites.',
      action: 'Sending POST /api/records (GWA: 1.3750)...',
    },
    {
      num: 'TIER 02',
      title: 'Node.js + Express',
      role: 'REST API Server',
      icon: Server,
      detail: 'Validates payload, serves 71 programs, and talks to PostgreSQL.',
      action: 'Validating & opening DB transaction...',
    },
    {
      num: 'TIER 03',
      title: 'PostgreSQL 16',
      role: 'Persistent Database',
      icon: Database,
      detail: 'Stores 11 units, 71 programs, 1,475 subjects & saved GWA history.',
      action: 'INSERT committed! Record #1 saved.',
    },
  ];

  return (
    <div className="unique-centered-slide">
      <div className="unique-top-center">
        <span className="eyebrow">02 — THREE-TIER ARCHITECTURE</span>
        <h2 className="slide-h2 centered">
          From static calculator to <span className="text-crimson">connected 3-tier cloud.</span>
        </h2>
        <button type="button" className="sim-action-btn" onClick={runSimulation} disabled={running}>
          <Play size={14} />
          <span>{running ? 'Tracing Live Request...' : 'Simulate GWA Save Request'}</span>
        </button>
      </div>

      <div className="horiz-tier-grid">
        {tiers.map((t, idx) => {
          const Icon = t.icon;
          const isLit = activeStep >= idx;
          const isCurrent = activeStep === idx;
          return (
            <motion.div
              key={t.num}
              className={`horiz-tier-card ${isLit ? 'is-lit' : ''} ${isCurrent ? 'is-current' : ''}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.12 }}
              whileHover={{ y: -6 }}
            >
              <div className="ht-top">
                <span className="ht-badge">{t.num}</span>
                <div className="ht-icon">
                  <Icon size={18} />
                </div>
              </div>
              <h3>{t.title}</h3>
              <div className="ht-role">{t.role}</div>
              <p>{t.detail}</p>
              <div className={`ht-live-log ${isLit ? 'visible' : ''}`}>
                {isLit ? t.action : 'Idle · Ready'}
              </div>
              {idx < tiers.length - 1 && (
                <div className={`ht-pipe ${activeStep > idx ? 'active' : ''}`} aria-hidden="true">
                  <ArrowRight size={16} />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {activeStep === 3 && (
        <motion.div
          className="sim-done-banner"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <CheckCircle2 size={15} />
          <span>HTTP 201 Created — GWA record persisted across all 3 tiers!</span>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================================
 * 2. SLIDE 5 — Interactive PostgreSQL Schema Explorer
 * ============================================================================ */
const DB_TABLES = [
  {
    name: 'colleges',
    count: '11 rows',
    desc: 'All 11 USeP academic units across Obrero, Mintal, Tagum-Mabini & Malabog.',
    cols: ['id (PK)', 'code', 'name', 'campus'],
    sample: 'CIC · College of Information and Computing · Obrero Campus',
  },
  {
    name: 'programs',
    count: '71 rows',
    desc: 'Every degree program linked to its parent college via college_id.',
    cols: ['id (PK)', 'college_id (FK)', 'name', 'curriculum_status'],
    sample: 'BS in Computer Science (Specialization: Data Science) · complete',
  },
  {
    name: 'terms',
    count: '215 rows',
    desc: 'Academic semesters and summer/off-semesters for each degree program.',
    cols: ['id (PK)', 'program_id (FK)', 'name', 'sort_order'],
    sample: 'Second Year - 2nd Semester · order: 4',
  },
  {
    name: 'subjects',
    count: '1,475 rows',
    desc: 'Official USeP prospectus subjects with audited credit unit weights.',
    cols: ['id (PK)', 'term_id (FK)', 'code', 'title', 'units'],
    sample: 'CS 227 · Automata Theory · 3.00 units',
  },
  {
    name: 'gwa_records',
    count: 'User History',
    desc: 'Every student GWA calculation saved to PostgreSQL with honor status.',
    cols: ['id (PK)', 'student_name', 'program_name', 'gwa', 'honor_status'],
    sample: 'Earl Josh Delgado · 1.2500 · University Scholar',
  },
];

export function InteractiveSchemaExplorer() {
  const [selected, setSelected] = useState(0);
  const tbl = DB_TABLES[selected];

  return (
    <div className="unique-centered-slide">
      <div className="unique-top-center">
        <span className="eyebrow">03 — DATABASE SCHEMA (database/init.sql)</span>
        <h2 className="slide-h2 centered">
          Five normalized tables powering <span className="text-crimson">every USeP campus.</span>
        </h2>
      </div>

      {/* Interactive Relation Chain */}
      <div className="schema-chain">
        {DB_TABLES.map((item, idx) => (
          <div key={item.name} className="schema-node-wrap">
            <button
              type="button"
              className={`schema-node ${idx === selected ? 'is-selected' : ''}`}
              onClick={() => setSelected(idx)}
            >
              <Database size={14} />
              <strong>{item.name}</strong>
              <span>{item.count}</span>
            </button>
            {idx < DB_TABLES.length - 1 && <span className="schema-arrow">→</span>}
          </div>
        ))}
      </div>

      {/* Selected Table Inspector Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tbl.name}
          className="schema-detail-card"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
        >
          <div className="sd-left">
            <div className="sd-title">
              <code>{tbl.name}</code>
              <span className="sd-count">{tbl.count}</span>
            </div>
            <p className="sd-desc">{tbl.desc}</p>
            <div className="sd-sample">
              <span>SAMPLE ROW:</span>
              <code>{tbl.sample}</code>
            </div>
          </div>

          <div className="sd-cols">
            <div className="sd-cols-head">COLUMNS</div>
            <div className="sd-col-pills">
              {tbl.cols.map((c) => (
                <span key={c} className={`sd-col-pill ${c.includes('PK') ? 'pk' : c.includes('FK') ? 'fk' : ''}`}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ============================================================================
 * 3. SLIDE 6 — Interactive Cold-Boot Auto-Seeding Stepper
 * ============================================================================ */
export function InteractiveBootStepper() {
  const [stage, setStage] = useState(4); // starts completed, user can click Reboot to watch live
  const [booting, setBooting] = useState(false);

  const runBoot = () => {
    if (booting) return;
    setBooting(true);
    setStage(0);
    setTimeout(() => setStage(1), 650);
    setTimeout(() => setStage(2), 1300);
    setTimeout(() => setStage(3), 2050);
    setTimeout(() => {
      setStage(4);
      setBooting(false);
    }, 2800);
  };

  const steps = [
    { num: '01', fn: 'waitForDatabase()', label: 'Ping PostgreSQL', stat: 'pg_isready OK' },
    { num: '02', fn: 'initSchema()', label: 'Create 5 Tables', stat: 'init.sql applied' },
    { num: '03', fn: 'seedDatabase()', label: 'Auto-Seed 4 Campuses', stat: '11u · 71p · 1,475s' },
    { num: '04', fn: 'app.listen(4000)', label: 'API Live & Healthy', stat: 'HTTP 200 Ready' },
  ];

  return (
    <div className="unique-centered-slide">
      <div className="unique-top-center">
        <span className="eyebrow">04 — ZERO-TOUCH STARTUP (backend/src/server.js)</span>
        <h2 className="slide-h2 centered">
          Deploy from scratch with <span className="text-crimson">zero manual SQL setup.</span>
        </h2>
        <button type="button" className="sim-action-btn" onClick={runBoot} disabled={booting}>
          <RotateCw size={14} className={booting ? 'spin-icon' : ''} />
          <span>{booting ? 'Booting Backend...' : 'Replay Cold-Start Boot'}</span>
        </button>
      </div>

      <div className="boot-stepper-grid">
        {steps.map((s, idx) => {
          const done = stage > idx;
          const active = stage === idx && booting;
          return (
            <motion.div
              key={s.num}
              className={`boot-card ${done ? 'is-done' : ''} ${active ? 'is-active' : ''}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
            >
              <div className="boot-top">
                <span className="boot-num">{s.num}</span>
                {done && <CheckCircle2 size={16} className="boot-check" />}
              </div>
              <code className="boot-fn">{s.fn}</code>
              <div className="boot-label">{s.label}</div>
              <div className="boot-bar">
                <motion.div
                  className="boot-bar-fill"
                  animate={{ width: done ? '100%' : active ? '60%' : '0%' }}
                  transition={{ duration: 0.45 }}
                />
              </div>
              <span className="boot-stat">{done ? s.stat : active ? 'Running...' : 'Waiting'}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. SLIDE 7 — Interactive Docker Home Server Vault Blueprint
 * ============================================================================ */
const CONTAINERS = [
  {
    id: 'proxy',
    name: 'grado-proxy',
    image: 'nginx:1.27-alpine',
    zone: 'PUBLIC ENTRYPOINT (:8080)',
    desc: 'Sole exposed container. Routes / to React and /api/* to Express.',
    exposed: true,
  },
  {
    id: 'frontend',
    name: 'grado-frontend',
    image: 'node:22 → nginx:alpine',
    zone: 'PRIVATE · grado-internal',
    desc: 'Serves the optimized React 19 + Vite 7 static web bundle on internal port 80.',
    exposed: false,
  },
  {
    id: 'backend',
    name: 'grado-backend',
    image: 'node:22-alpine (non-root)',
    zone: 'PRIVATE · grado-internal',
    desc: 'Runs Express REST API on port 4000 with automated Docker HEALTHCHECK.',
    exposed: false,
  },
  {
    id: 'db',
    name: 'grado-db + pgdata',
    image: 'postgres:16-alpine',
    zone: 'PRIVATE · grado-internal',
    desc: 'Completely unreachable from the internet. Data persists in named volume pgdata.',
    exposed: false,
  },
];

export function InteractiveDockerVault() {
  const [picked, setPicked] = useState(CONTAINERS[0]);

  return (
    <div className="unique-centered-slide">
      <div className="unique-top-center">
        <span className="eyebrow">05 — HOME SERVER · DOCKER COMPOSE</span>
        <h2 className="slide-h2 centered">
          One laptop. Four containers. <span className="text-crimson">One command.</span>
        </h2>
      </div>

      <div className="vault-layout">
        <div className="vault-diagram">
          {/* Public Entry */}
          <button
            type="button"
            className={`vault-box public ${picked.id === 'proxy' ? 'is-selected' : ''}`}
            onClick={() => setPicked(CONTAINERS[0])}
          >
            <Globe size={16} />
            <div>
              <strong>grado-proxy</strong>
              <span>Exposed :8080</span>
            </div>
          </button>

          {/* Private Internal Network Vault */}
          <div className="vault-private-zone">
            <div className="vault-zone-label">
              <Lock size={12} />
              <span>grado-internal · Private Isolated Bridge Network</span>
            </div>
            <div className="vault-inner-grid">
              {CONTAINERS.slice(1).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`vault-box ${picked.id === c.id ? 'is-selected' : ''}`}
                  onClick={() => setPicked(c)}
                >
                  {c.id === 'db' ? <HardDrive size={16} /> : c.id === 'backend' ? <Server size={16} /> : <Layers size={16} />}
                  <div>
                    <strong>{c.name}</strong>
                    <span>{c.id === 'db' ? 'Volume: pgdata' : 'Internal Only'}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Container Inspector */}
        <motion.div key={picked.id} className="vault-inspector" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
          <span className={`vault-pill ${picked.exposed ? 'pub' : 'priv'}`}>{picked.zone}</span>
          <h3>{picked.name}</h3>
          <code className="vault-img">{picked.image}</code>
          <p>{picked.desc}</p>
          <div className="vault-cmd-hint">Started via: <code>docker compose up -d --build</code></div>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. SLIDE 8 — Interactive Nginx Reverse Proxy Router Playground
 * ============================================================================ */
const ROUTES = [
  {
    id: 'web',
    label: 'GET /',
    target: 'grado-frontend:80',
    outcome: 'allowed',
    summary: 'Serves the React web app bundle directly through Nginx.',
  },
  {
    id: 'api',
    label: 'GET /api/colleges',
    target: 'grado-backend:4000',
    outcome: 'allowed',
    summary: 'Proxies API calls to Express, which queries PostgreSQL internally.',
  },
  {
    id: 'db',
    label: 'Direct :5432 Probe',
    target: 'grado-db:5432',
    outcome: 'blocked',
    summary: 'BLOCKED! Port 5432 is never published to the host or internet.',
  },
];

export function InteractiveNginxRouter() {
  const [route, setRoute] = useState(ROUTES[0]);

  return (
    <div className="unique-centered-slide">
      <div className="unique-top-center">
        <span className="eyebrow">06 — NGINX REVERSE PROXY</span>
        <h2 className="slide-h2 centered">
          Click a request to watch <span className="text-crimson">Nginx route traffic.</span>
        </h2>
      </div>

      <div className="router-controls">
        {ROUTES.map((r) => (
          <button
            key={r.id}
            type="button"
            className={`router-btn ${route.id === r.id ? 'is-active' : ''} ${r.outcome === 'blocked' ? 'is-danger' : ''}`}
            onClick={() => setRoute(r)}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="router-stage">
        <div className="router-end">
          <Globe size={18} className="text-crimson" />
          <strong>Student Browser</strong>
          <code>{route.label}</code>
        </div>

        <motion.div
          key={`p1-${route.id}`}
          className={`router-beam ${route.outcome}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.4 }}
        />

        <div className="router-hub">
          <ShieldCheck size={20} />
          <strong>Nginx Proxy</strong>
          <span>:8080</span>
        </div>

        <motion.div
          key={`p2-${route.id}`}
          className={`router-beam ${route.outcome}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        />

        <div className={`router-end target ${route.outcome}`}>
          {route.outcome === 'blocked' ? <ShieldAlert size={18} /> : <CheckCircle2 size={18} />}
          <strong>{route.target}</strong>
          <span>{route.outcome === 'blocked' ? 'ACCESS DENIED' : '200 OK'}</span>
        </div>
      </div>

      <motion.div key={`s-${route.id}`} className={`router-summary ${route.outcome}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        {route.summary}
      </motion.div>
    </div>
  );
}

/* ============================================================================
 * 6. SLIDE 10 — Interactive CGNAT vs Tailscale Funnel Bridge
 * ============================================================================ */
export function InteractiveCgnatBridge() {
  const [mode, setMode] = useState('tailscale'); // 'cgnat' | 'tailscale'

  return (
    <div className="unique-centered-slide">
      <div className="unique-top-center">
        <span className="eyebrow">07 — BYPASSING HOME ISP CGNAT</span>
        <h2 className="slide-h2 centered">
          Reachable worldwide with <span className="text-crimson">zero open router ports.</span>
        </h2>
        <div className="mode-toggle-group">
          <button
            type="button"
            className={`router-btn ${mode === 'cgnat' ? 'is-active is-danger' : ''}`}
            onClick={() => setMode('cgnat')}
          >
            Traditional Port Forwarding
          </button>
          <button
            type="button"
            className={`router-btn ${mode === 'tailscale' ? 'is-active' : ''}`}
            onClick={() => setMode('tailscale')}
          >
            Tailscale Funnel (Our Solution)
          </button>
        </div>
      </div>

      <div className="cgnat-visual-row">
        <div className="cgnat-box">
          <Cpu size={18} className="text-crimson" />
          <strong>Home Laptop</strong>
          <span>localhost:8080</span>
        </div>

        <div className={`cgnat-wall ${mode === 'tailscale' ? 'bypassed' : 'blocked'}`}>
          <Wifi size={16} />
          <strong>ISP CGNAT</strong>
          <span>{mode === 'tailscale' ? 'Bypassed via Outbound Tunnel' : 'BLOCKS Incoming Traffic'}</span>
        </div>

        <div className={`cgnat-box ${mode === 'tailscale' ? 'connected' : 'failed'}`}>
          <Globe size={18} />
          <strong>Public Internet</strong>
          <span>{mode === 'tailscale' ? 'HTTPS · laptop-4guejiuv.tail2bfb41.ts.net' : 'Unreachable (No Public IP)'}</span>
        </div>
      </div>

      <AnimatedTerminal
        compact
        steps={[
          {
            prompt: 'PS>',
            command: 'tailscale serve status',
            output: [
              { text: 'https://laptop-4guejiuv.tail2bfb41.ts.net (Funnel on)', tone: 'accent' },
              { text: '|-- / proxy http://localhost:8080', tone: 'info' },
            ],
          },
        ]}
      />
    </div>
  );
}

/* ============================================================================
 * 7. SLIDE 13 — Interactive Persistence Restart Simulator
 * ============================================================================ */
export function InteractivePersistenceSim() {
  const [status, setStatus] = useState('running'); // 'running' | 'restarting' | 'verified'

  const triggerRestart = () => {
    if (status === 'restarting') return;
    setStatus('restarting');
    setTimeout(() => setStatus('verified'), 1800);
  };

  return (
    <div className="unique-centered-slide">
      <div className="unique-top-center">
        <span className="eyebrow">08 — POSTGRESQL VOLUME SURVIVAL</span>
        <h2 className="slide-h2 centered">
          Restart the server—<span className="text-crimson">saved records stay intact.</span>
        </h2>
        <button type="button" className="sim-action-btn" onClick={triggerRestart} disabled={status === 'restarting'}>
          <RotateCw size={14} className={status === 'restarting' ? 'spin-icon' : ''} />
          <span>{status === 'restarting' ? 'Restarting db & backend...' : 'Simulate Container Restart'}</span>
        </button>
      </div>

      <div className="persist-grid">
        <div className="persist-cards">
          <div className={`p-container-card ${status === 'restarting' ? 'is-restarting' : ''}`}>
            <Server size={18} />
            <div>
              <strong>grado-backend &amp; grado-db</strong>
              <span>
                {status === 'restarting'
                  ? 'Restarting containers...'
                  : 'Up & Healthy (Restarted)'}
              </span>
            </div>
          </div>

          <div className="p-volume-card">
            <HardDrive size={20} />
            <div>
              <strong>Docker Volume: pgdata</strong>
              <span>Always mounted &amp; untouched during restarts</span>
              <div className="p-record-badge">
                <CheckCircle2 size={13} />
                <span>Saved Record: Earl Josh Delgado · GWA 1.2500 · INTACT</span>
              </div>
            </div>
          </div>
        </div>

        <AnimatedTerminal
          compact
          steps={[
            {
              prompt: 'PS>',
              command: 'docker compose restart db backend',
              output: [
                { text: ' ✔ Container grado-db       Started (0.8s)', tone: 'success' },
                { text: ' ✔ Container grado-backend  Started (1.1s)', tone: 'success' },
                { text: 'Persistence verified: saved GWA record survived restart.', tone: 'info' },
              ],
            },
          ]}
        />
      </div>
    </div>
  );
}
