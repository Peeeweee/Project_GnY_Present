import { motion } from 'framer-motion';
import {
  Folder,
  FileCode2,
  Database,
  Server,
  ShieldCheck,
  Globe,
  Lock,
  ArrowRight,
  Cpu,
  HardDrive,
  Network,
  CheckCircle2,
  GitBranch,
  ExternalLink,
  Layers,
} from 'lucide-react';
import ThreeTier3D from '../components/ThreeTier3D';
import CodeWindow from '../components/CodeWindow';
import AnimatedTerminal from '../components/AnimatedTerminal';
import { LiveDemoFrame, LiveHealthMonitor, LIVE_SYSTEM_URL } from '../components/LiveDemoFrame';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
});

export const SLIDES = [
  // 1. Title Slide
  {
    id: 'title',
    part: 'PART 1 · OVERVIEW & ARCHITECTURE',
    speaker: 'Renan',
    duration: '0:00',
    title: 'Grado ni Yano',
    script:
      'Every semester, USeP students compute their General Weighted Average by hand. They multiply grades by units, add everything up, and hope they did not make a mistake. The result also decides whether they qualify for the Dean’s List. Our solution is Grado ni Yano—a web-based GWA calculator applying official USeP grading rules across all four campuses.',
    render: () => (
      <div className="slide-hero">
        <motion.div className="hero-orb" animate={{ rotate: 360 }} transition={{ duration: 26, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="hero-pill" {...fadeUp(0.05)}>
          <Layers size={14} />
          <span>ICE 415 · CLOUD COMPUTING · FINAL DEPLOYMENT</span>
        </motion.div>

        <motion.h1 className="hero-title" {...fadeUp(0.12)}>
          Grado ni <span className="text-crimson">Yano</span>
        </motion.h1>

        <motion.p className="hero-subtitle" {...fadeUp(0.2)}>
          A Self-Hosted, Three-Tier Cloud General Weighted Average (GWA) Calculator for the University of Southeastern Philippines.
        </motion.p>

        <motion.div className="campus-row" {...fadeUp(0.28)}>
          {['Obrero Campus', 'Mintal Campus', 'Tagum-Mabini', 'Malabog Campus'].map((c) => (
            <span key={c} className="campus-chip">
              {c}
            </span>
          ))}
        </motion.div>

        <motion.div className="speaker-strip" {...fadeUp(0.36)}>
          <div className="speaker-card">
            <span className="sp-part">Part 1 · Architecture</span>
            <strong>John Renan Labay</strong>
          </div>
          <div className="speaker-card">
            <span className="sp-part">Part 2 · Home Server &amp; Network</span>
            <strong>Kent Paulo Delgado</strong>
          </div>
          <div className="speaker-card">
            <span className="sp-part">Part 3 · Live Cloud Demo</span>
            <strong>Earl Josh Delgado</strong>
          </div>
        </motion.div>
      </div>
    ),
  },

  // 2. Problem & Solution
  {
    id: 'problem-solution',
    part: 'PART 1 · OVERVIEW & ARCHITECTURE',
    speaker: 'Renan',
    duration: '0:30',
    title: 'Why Grado ni Yano?',
    script:
      'Every semester, USeP students compute their General Weighted Average by hand. They multiply grades by units, add everything up, and hope they did not make a mistake. Our solution applies the official USeP grading rules, checks Dean’s List eligibility, and covers all four campuses: Obrero, Mintal, Tagum-Mabini, and Malabog.',
    render: () => (
      <div className="slide-grid-2">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            THE PROBLEM &amp; SOLUTION
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            Eliminating manual GWA errors across all four USeP campuses
          </motion.h2>
          <motion.div className="compare-cards" {...fadeUp(0.18)}>
            <div className="info-card muted">
              <div className="info-card-label">Before · Manual Spreadsheets</div>
              <p>
                Students multiply grades by units by hand, risking wrong unit counts, missed
                prerequisite impacts, and inaccurate Dean&apos;s List checks.
              </p>
            </div>
            <div className="info-card crimson-border">
              <div className="info-card-label crimson">After · Grado ni Yano Cloud</div>
              <p>
                Official USeP grading rules, irregular drop (AW/DRP) checks, automatic Dean&apos;s
                List evaluation, and persistent PostgreSQL cloud history.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="stat-grid-2x2">
          {[
            { num: '4', label: 'USeP Campuses', sub: 'Obrero · Mintal · Tagum · Malabog' },
            { num: '11', label: 'Academic Units', sub: 'Pre-seeded colleges & schools' },
            { num: '71', label: 'Degree Programs', sub: 'Full prospectus support' },
            { num: '1,475', label: 'Audited Subjects', sub: 'Verified official unit weights' },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              className="stat-tile"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14 + idx * 0.08 }}
            >
              <div className="stat-num">{item.num}</div>
              <div className="stat-label">{item.label}</div>
              <div className="stat-sub">{item.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    ),
  },

  // 3. 3D Three-Tier Architecture
  {
    id: 'architecture',
    part: 'PART 1 · OVERVIEW & ARCHITECTURE',
    speaker: 'Renan',
    duration: '1:05',
    title: 'Three-Tier Cloud Architecture',
    script:
      'The first version only had a frontend. It could calculate, but it could not save anything. For this course, we upgraded it into a full three-tier cloud system: Tier 1 React 19 & Vite 7 frontend, Tier 2 Node.js & Express REST API, and Tier 3 PostgreSQL 16 database.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            SYSTEM ARCHITECTURE
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            Upgraded from static SPA to a full <span className="text-crimson">3-Tier Cloud Stack</span>
          </motion.h2>
          <motion.div className="evolution-bar" {...fadeUp(0.18)}>
            <span className="evo-pill old">v1 · Frontend-Only (localStorage)</span>
            <ArrowRight size={16} className="evo-arrow" />
            <span className="evo-pill new">v2 · Full 3-Tier Cloud System</span>
          </motion.div>
          <motion.ul className="feature-list" {...fadeUp(0.24)}>
            <li>
              <strong>Tier 1 (Frontend):</strong> React 19 + Vite 7 executes USeP grading logic
              directly in the browser.
            </li>
            <li>
              <strong>Tier 2 (Backend):</strong> Node.js 22 + Express REST API serves curricula,
              health metrics, and GWA CRUD.
            </li>
            <li>
              <strong>Tier 3 (Database):</strong> PostgreSQL 16 stores 11 units, 71 programs, 1,475
              subjects, and every saved student record.
            </li>
          </motion.ul>
        </div>

        <ThreeTier3D mode="three-tier" />
      </div>
    ),
  },

  // 4. Repository & database/init.sql
  {
    id: 'repo-schema',
    part: 'PART 1 · OVERVIEW & ARCHITECTURE',
    speaker: 'Renan',
    duration: '1:45',
    title: 'Repository & Database Schema',
    script:
      'In our repository, the src folder is the frontend, and the backend folder is the API. Opening database/init.sql, this file defines the database tables: colleges, programs, semesters, subjects, and saved records.',
    render: () => (
      <div className="slide-grid-code">
        <motion.div className="vscode-tree" {...fadeUp(0.08)}>
          <div className="tree-head">EXPLORER · PROJECT_USEP_GRADO</div>
          <div className="tree-item folder">
            <Folder size={14} /> <span>src/</span> <em>React 19 Frontend</em>
          </div>
          <div className="tree-item indent">
            <FileCode2 size={13} /> <span>App.jsx · GradesTable.jsx</span>
          </div>
          <div className="tree-item folder">
            <Folder size={14} /> <span>backend/</span> <em>Express REST API</em>
          </div>
          <div className="tree-item indent">
            <FileCode2 size={13} /> <span>src/server.js · db.js · seed.js</span>
          </div>
          <div className="tree-item folder active">
            <Folder size={14} /> <span>database/</span>
          </div>
          <div className="tree-item indent active-file">
            <Database size={13} /> <span>init.sql</span>
          </div>
          <div className="tree-item folder">
            <Folder size={14} /> <span>infra/</span> <em>Nginx &amp; Tailscale</em>
          </div>
          <div className="tree-item">
            <FileCode2 size={13} /> <span>docker-compose.yml</span>
          </div>
        </motion.div>

        <CodeWindow
          filename="database/init.sql"
          language="SQL"
          highlightLines={[1, 6, 12, 18, 24]}
          lines={[
            'CREATE TABLE IF NOT EXISTS colleges (',
            '  id SERIAL PRIMARY KEY, code VARCHAR(32), name TEXT UNIQUE, campus TEXT',
            ');',
            '',
            '-- 71 degree programs linked to their academic unit',
            'CREATE TABLE IF NOT EXISTS programs (',
            '  id SERIAL PRIMARY KEY, college_id INT REFERENCES colleges(id),',
            '  name TEXT NOT NULL, curriculum_status VARCHAR(32)',
            ');',
            '',
            '-- Semesters and 1,475 official USeP subjects',
            'CREATE TABLE IF NOT EXISTS terms (',
            '  id SERIAL PRIMARY KEY, program_id INT REFERENCES programs(id), name TEXT',
            ');',
            '',
            'CREATE TABLE IF NOT EXISTS subjects (',
            '  id SERIAL PRIMARY KEY, term_id INT REFERENCES terms(id),',
            '  code VARCHAR(64), title TEXT, units NUMERIC(4,2)',
            ');',
            '',
            '-- Saved GWA history persisted in pgdata volume',
            'CREATE TABLE IF NOT EXISTS gwa_records (',
            '  id SERIAL PRIMARY KEY, student_name TEXT, program_name TEXT,',
            '  term_name TEXT, gwa NUMERIC(6,4), honor_status TEXT',
            ');',
          ]}
        />
      </div>
    ),
  },

  // 5. Auto-Seeding Backend Startup
  {
    id: 'backend-startup',
    part: 'PART 1 · OVERVIEW & ARCHITECTURE',
    speaker: 'Renan',
    duration: '2:10',
    title: 'Zero-Touch Auto-Seeding',
    script:
      'When the backend starts, it first waits until the database is ready. Then it prepares the tables, and if the database is empty, it loads the data for all four campuses automatically. Anyone can deploy the system from scratch without manual setup. Now Paulo will explain where all of this runs.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            SELF-PROVISIONING API
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            Automated cold-start bootstrap in <span className="text-crimson">server.js</span>
          </motion.h2>
          <div className="pipeline-steps">
            {[
              { step: '01', name: 'waitForDatabase()', desc: 'Retries PostgreSQL connection until pg_isready passes.' },
              { step: '02', name: 'initSchema()', desc: 'Executes database/init.sql idempotently on boot.' },
              { step: '03', name: 'seedDatabase()', desc: 'Detects empty tables and seeds all 4 USeP campuses automatically.' },
              { step: '04', name: 'app.listen(4000)', desc: 'Marks container healthy and opens REST endpoints.' },
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                className="pipe-step"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.14 + idx * 0.1 }}
              >
                <span className="pipe-num">{item.step}</span>
                <div>
                  <code>{item.name}</code>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <CodeWindow
          filename="backend/src/server.js"
          language="JavaScript"
          highlightLines={[3, 4, 5, 8]}
          lines={[
            'async function startServer() {',
            '  try {',
            '    await waitForDatabase();',
            '    await initSchema();',
            '    await seedDatabase(); // Auto-loads all 4 campuses',
            '',
            '    app.listen(PORT, "0.0.0.0", () => {',
            '      console.log(`Grado API listening on :${PORT}`);',
            '    });',
            '  } catch (err) {',
            '    console.error("Startup failed:", err);',
            '    process.exit(1);',
            '  }',
            '}',
            '',
            'startServer();',
          ]}
        />
      </div>
    ),
  },

  // 6. Home Server & Docker Compose (Part 2 - Paulo)
  {
    id: 'docker-compose',
    part: 'PART 2 · HOME SERVER & NETWORKING',
    speaker: 'Paulo',
    duration: '2:30',
    title: 'Home Server & Docker Compose',
    script:
      'Instead of renting a cloud provider, we turned our own laptop into a home server. Everything runs in Docker containers managed from a single docker-compose.yml file: grado-db with pgdata volume, grado-backend with health checks, grado-frontend, and grado-proxy. Only Nginx is exposed to the outside.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <ThreeTier3D mode="docker-stack" />

        <CodeWindow
          filename="docker-compose.yml"
          language="YAML"
          highlightLines={[4, 7, 13, 18, 22]}
          lines={[
            'services:',
            '  db:',
            '    image: postgres:16-alpine',
            '    volumes: ["pgdata:/var/lib/postgresql/data"]',
            '    networks: [grado-internal]',
            '  backend:',
            '    build: { context: ., dockerfile: backend/Dockerfile }',
            '    depends_on: { db: { condition: service_healthy } }',
            '    networks: [grado-internal]',
            '  frontend:',
            '    build: { context: ., dockerfile: Dockerfile.frontend }',
            '    networks: [grado-internal]',
            '  proxy:',
            '    image: nginx:1.27-alpine',
            '    ports: ["8080:80"] # Sole host entrypoint',
            '    networks: [grado-internal]',
            'networks:',
            '  grado-internal: { driver: bridge }',
            'volumes:',
            '  pgdata:',
          ]}
        />
      </div>
    ),
  },

  // 7. Nginx Reverse Proxy
  {
    id: 'nginx-proxy',
    part: 'PART 2 · HOME SERVER & NETWORKING',
    speaker: 'Paulo',
    duration: '3:15',
    title: 'Nginx Reverse Proxy & Isolation',
    script:
      'Nginx acts as a reverse proxy, the single entry point of the system. Normal page requests go to the React frontend. Any request that starts with /api goes to the Express backend. Users only ever see one address, and nobody on the internet can talk to PostgreSQL directly.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            SINGLE ENTRYPOINT ROUTING
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            One public address, <span className="text-crimson">zero exposed internals</span>
          </motion.h2>

          <div className="route-diagram">
            <div className="route-node client">
              <Globe size={16} />
              <div>
                <strong>HTTPS Request</strong>
                <span>laptop-4guejiuv.tail2bfb41.ts.net</span>
              </div>
            </div>
            <div className="route-branches">
              <motion.div className="route-branch" {...fadeUp(0.2)}>
                <span className="route-path">/</span>
                <ArrowRight size={14} />
                <span className="route-target">grado-frontend:80 (React SPA)</span>
              </motion.div>
              <motion.div className="route-branch api" {...fadeUp(0.28)}>
                <span className="route-path">/api/*</span>
                <ArrowRight size={14} />
                <span className="route-target">grado-backend:4000 (Express)</span>
              </motion.div>
              <motion.div className="route-branch locked" {...fadeUp(0.36)}>
                <Lock size={13} />
                <span className="route-target">grado-db:5432 · Private to grado-internal</span>
              </motion.div>
            </div>
          </div>
        </div>

        <CodeWindow
          filename="infra/nginx/default.conf"
          language="NGINX"
          highlightLines={[6, 7, 13, 14]}
          lines={[
            'server {',
            '  listen 80;',
            '  gzip on;',
            '',
            '  # Backend REST API',
            '  location /api/ {',
            '    proxy_pass http://backend:4000/api/;',
            '    proxy_set_header Host $host;',
            '    proxy_set_header X-Forwarded-Proto $scheme;',
            '  }',
            '',
            '  # Frontend React SPA',
            '  location / {',
            '    proxy_pass http://frontend:80;',
            '    proxy_set_header Host $host;',
            '  }',
            '}',
          ]}
        />
      </div>
    ),
  },

  // 8. Terminal: docker compose ps
  {
    id: 'terminal-docker-ps',
    part: 'PART 2 · HOME SERVER & NETWORKING',
    speaker: 'Paulo',
    duration: '3:50',
    title: 'Verifying Container Health',
    script:
      'Running docker compose ps in the terminal confirms that all four containers are running, and that both the PostgreSQL database and Express backend are marked healthy.',
    render: () => (
      <div className="slide-single-wide">
        <div className="slide-header-inline">
          <div>
            <span className="eyebrow">CONTAINER TELEMETRY</span>
            <h2 className="slide-h2">All four services up &amp; health-checked</h2>
          </div>
          <div className="badge-pair">
            <span className="status-chip ok">
              <CheckCircle2 size={13} /> grado-db: healthy
            </span>
            <span className="status-chip ok">
              <CheckCircle2 size={13} /> grado-backend: healthy
            </span>
          </div>
        </div>

        <AnimatedTerminal
          steps={[
            {
              prompt: 'PS C:\\Project_USeP_Grado>',
              command: 'docker compose ps',
              output: [
                {
                  text: 'NAME             IMAGE                         SERVICE    STATUS                 PORTS',
                  tone: 'dim',
                },
                {
                  text: 'grado-backend    project_usep_grado-backend    backend    Up 38 minutes (healthy) 4000/tcp',
                  tone: 'success',
                },
                {
                  text: 'grado-db         postgres:16-alpine            db         Up 38 minutes (healthy) 5432/tcp',
                  tone: 'success',
                },
                {
                  text: 'grado-frontend   project_usep_grado-frontend   frontend   Up 38 minutes           80/tcp',
                  tone: 'info',
                },
                {
                  text: 'grado-proxy      nginx:1.27-alpine             proxy      Up 38 minutes           0.0.0.0:8080->80/tcp',
                  tone: 'accent',
                },
              ],
            },
          ]}
        />
      </div>
    ),
  },

  // 9. Tailscale Funnel & CGNAT Bypass
  {
    id: 'tailscale-cgnat',
    part: 'PART 2 · HOME SERVER & NETWORKING',
    speaker: 'Paulo',
    duration: '4:15',
    title: 'Bypassing CGNAT with Tailscale Funnel',
    script:
      'Many home connections use Carrier-Grade NAT, or CGNAT, so traditional port forwarding does not work. We solved this with Tailscale: first, an encrypted WireGuard mesh; second, Tailscale Funnel publishes the site to the public internet with automatic DNS and HTTPS—without opening a single router port. Now Earl will show everything working live.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            PUBLIC ACCESS WITHOUT PORT FORWARDING
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            Encrypted <span className="text-crimson">Tailscale Funnel</span> through ISP CGNAT
          </motion.h2>

          <div className="tunnel-flow">
            {[
              { icon: Cpu, title: 'Home Laptop (Behind CGNAT)', sub: 'localhost:8080 · No router ports opened' },
              { icon: ShieldCheck, title: 'Outbound WireGuard Tunnel', sub: 'Tailscale IP 100.108.23.29 · Encrypted' },
              { icon: Globe, title: 'Public HTTPS Endpoint', sub: 'https://laptop-4guejiuv.tail2bfb41.ts.net/' },
            ].map((node, idx) => {
              const Icon = node.icon;
              return (
                <motion.div key={node.title} className="tunnel-node" {...fadeUp(0.16 + idx * 0.1)}>
                  <div className="tunnel-icon">
                    <Icon size={16} />
                  </div>
                  <div>
                    <strong>{node.title}</strong>
                    <span>{node.sub}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <p className="subtle-footnote">
            Optional Cloudflare Zero Trust Tunnel (<code>--profile tunnel</code>) is also pre-wired for custom domains.
          </p>
        </div>

        <AnimatedTerminal
          compact
          steps={[
            {
              prompt: 'PS>',
              command: 'tailscale status',
              output: [
                { text: '100.108.23.29   laptop-4guejiuv   windows   active; direct', tone: 'success' },
              ],
            },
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
    ),
  },

  // 10. LIVE EMBEDDED DEMO (Part 3 - Earl) — Auto-opens the live app!
  {
    id: 'live-demo',
    part: 'PART 3 · LIVE CLOUD DEMO',
    speaker: 'Earl',
    duration: '5:00',
    title: 'Live System Demo (Auto-Embedded)',
    script:
      'To prove this is truly public, we open https://laptop-4guejiuv.tail2bfb41.ts.net right here—served live over HTTPS from our home laptop. Enter a student name, select college, program, and semester, input grades (1.00, 1.25, 1.50), click Show Computation, Calculate My GWA, and Save to Cloud DB.',
    render: () => (
      <div className="slide-demo-full">
        <LiveDemoFrame initialDevice="desktop" />
      </div>
    ),
  },

  // 11. LIVE /api/health Telemetry
  {
    id: 'live-health',
    part: 'PART 3 · LIVE CLOUD DEMO',
    speaker: 'Earl',
    duration: '5:45',
    title: 'Live /api/health Endpoint',
    script:
      'This is the live /api/health endpoint. It confirms that the Express backend is running, PostgreSQL is connected, and reports the exact number of colleges, programs, subjects, and saved GWA records in real time.',
    render: () => (
      <div className="slide-single-wide">
        <div className="slide-header-inline">
          <div>
            <span className="eyebrow">REAL-TIME BACKEND TELEMETRY</span>
            <h2 className="slide-h2">
              Live probe of <span className="text-crimson">/api/health</span>
            </h2>
          </div>
          <a
            href={`${LIVE_SYSTEM_URL}api/health`}
            target="_blank"
            rel="noreferrer"
            className="embed-ctrl-btn"
          >
            <ExternalLink size={14} />
            <span>Open JSON</span>
          </a>
        </div>
        <LiveHealthMonitor />
      </div>
    ),
  },

  // 12. Persistence Test (docker compose restart db backend)
  {
    id: 'persistence-test',
    part: 'PART 3 · LIVE CLOUD DEMO',
    speaker: 'Earl',
    duration: '6:40',
    title: 'PostgreSQL Persistence Proof',
    script:
      'Does the data really persist? We run docker compose restart db backend. While they restart, remember that the data lives in the Docker volume pgdata, not inside the container. When we refresh the app, the saved GWA record is still there.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            VOLUME SURVIVAL TEST
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            Records survive full container restarts via <span className="text-crimson">pgdata</span>
          </motion.h2>
          <motion.div className="volume-card" {...fadeUp(0.18)}>
            <HardDrive size={20} className="text-crimson" />
            <div>
              <strong>Docker Named Volume: pgdata</strong>
              <p>
                Mounted at <code>/var/lib/postgresql/data</code>. Stopping or restarting{' '}
                <code>grado-db</code> and <code>grado-backend</code> leaves every saved student GWA
                record intact.
              </p>
            </div>
          </motion.div>
        </div>

        <AnimatedTerminal
          steps={[
            {
              prompt: 'PS C:\\Project_USeP_Grado>',
              command: 'docker compose restart db backend',
              output: [
                { text: '[+] Restarting 2/2', tone: 'dim' },
                { text: ' ✔ Container grado-db       Started   (0.8s)', tone: 'success' },
                { text: ' ✔ Container grado-backend  Started   (1.1s)', tone: 'success' },
              ],
            },
            {
              prompt: 'PS C:\\Project_USeP_Grado>',
              command: 'Invoke-RestMethod "https://laptop-4guejiuv.tail2bfb41.ts.net/api/records"',
              output: [
                { text: 'records : {@{id=1; student_name="Earl Josh Delgado"; gwa=1.2500; honor_status="University Scholar"}}', tone: 'info' },
                { text: 'Persistence verified: record survived DB & API restart.', tone: 'success' },
              ],
            },
          ]}
        />
      </div>
    ),
  },

  // 13. Automated Verification Script
  {
    id: 'verify-script',
    part: 'PART 3 · LIVE CLOUD DEMO',
    speaker: 'Earl',
    duration: '7:20',
    title: 'End-to-End Verification Script',
    script:
      'Finally, we run our verification script against the public link. It automatically checks Docker containers, tests GET /api/health, GET /api/colleges, and runs a full POST -> GET -> DELETE cycle against PostgreSQL. All checks passed.',
    render: () => (
      <div className="slide-single-wide">
        <div className="slide-header-inline">
          <div>
            <span className="eyebrow">AUTOMATED SMOKE TEST</span>
            <h2 className="slide-h2">One-command public HTTPS verification</h2>
          </div>
          <span className="status-chip ok">
            <CheckCircle2 size={13} /> 4 / 4 Checks Passed
          </span>
        </div>

        <AnimatedTerminal
          steps={[
            {
              prompt: 'PS C:\\Project_USeP_Grado>',
              command: '.\\scripts\\verify-deployment.ps1 -BaseUrl "https://laptop-4guejiuv.tail2bfb41.ts.net"',
              output: [
                { text: '=== Verifying Grado ni Yano Deployment at https://laptop-4guejiuv.tail2bfb41.ts.net ===', tone: 'accent' },
                { text: '1. Checking Docker containers...   [grado-db: healthy, grado-backend: healthy, grado-frontend: Up, grado-proxy: Up]', tone: 'info' },
                { text: '2. Testing GET /api/health ...     status: ok | database: connected | subjects: 1475', tone: 'success' },
                { text: '3. Testing GET /api/colleges ...   Colleges returned: 11', tone: 'success' },
                { text: '4. Testing POST -> GET -> DELETE /api/records (PostgreSQL persistence)...', tone: 'info' },
                { text: '   Created record ID: 8 -> Fetched matching records: 1 -> Cleaned up test record ID: 8', tone: 'default' },
                { text: 'All deployment checks PASSED!', tone: 'success' },
              ],
            },
          ]}
        />
      </div>
    ),
  },

  // 14. Summary & Closing
  {
    id: 'closing',
    part: 'CLOSING · SUMMARY',
    speaker: 'Earl / Group 11',
    duration: '8:00',
    title: 'Thank You for Watching',
    script:
      'To summarize, Grado ni Yano shows how containers, a reverse proxy, network isolation, tunneling, DNS, HTTPS, and persistent storage work together in a home-hosted cloud system. It started as a simple calculator, and now it is a real, deployed, three-tier application that any USeP student can use from anywhere. Thank you for watching.',
    render: () => (
      <div className="slide-hero">
        <motion.span className="eyebrow" {...fadeUp(0.05)}>
          ICE 415 · CLOUD COMPUTING SUMMARY
        </motion.span>
        <motion.h2 className="hero-title closing-title" {...fadeUp(0.1)}>
          From Simple Calculator to <span className="text-crimson">Real Cloud System</span>
        </motion.h2>

        <motion.div className="pillar-grid" {...fadeUp(0.2)}>
          {[
            { icon: Layers, label: 'Docker Containers' },
            { icon: Server, label: 'Nginx Reverse Proxy' },
            { icon: ShieldCheck, label: 'Network Isolation' },
            { icon: Network, label: 'Tailscale Tunneling' },
            { icon: Globe, label: 'MagicDNS & HTTPS' },
            { icon: HardDrive, label: 'Persistent Storage' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="pillar-chip">
                <Icon size={15} className="text-crimson" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </motion.div>

        <motion.div className="closing-links" {...fadeUp(0.3)}>
          <a href={LIVE_SYSTEM_URL} target="_blank" rel="noreferrer" className="closing-link primary">
            <Globe size={15} />
            <span>{LIVE_SYSTEM_URL}</span>
          </a>
          <a
            href="https://github.com/Peeeweee/Project_Grado_ni_Yano"
            target="_blank"
            rel="noreferrer"
            className="closing-link"
          >
            <GitBranch size={15} />
            <span>github.com/Peeeweee/Project_Grado_ni_Yano</span>
          </a>
        </motion.div>

        <motion.p className="closing-thanks" {...fadeUp(0.38)}>
          Thank you for watching — Kent Paulo Delgado · John Renan Labay · Earl Josh Delgado
        </motion.p>
      </div>
    ),
  },
];
