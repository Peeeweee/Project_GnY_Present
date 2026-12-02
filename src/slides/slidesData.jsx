import { motion } from 'framer-motion';
import {
  Server,
  ShieldCheck,
  Globe,
  HardDrive,
  Network,
  CheckCircle2,
  GitBranch,
  ExternalLink,
  Layers,
} from 'lucide-react';
import TiltCard3D from '../components/TiltCard3D';
import AnimatedTerminal from '../components/AnimatedTerminal';
import { LiveDemoFrame, LiveHealthMonitor, LIVE_SYSTEM_URL } from '../components/LiveDemoFrame';
import { StudentStoryScene, ClosingStudent3D } from '../components/StudentStory3D';
import HeroTitle3D from '../components/HeroTitle3D';
import {
  InteractiveThreeTier,
  InteractiveSchemaExplorer,
  InteractiveBootStepper,
  InteractiveDockerVault,
  InteractiveNginxRouter,
  InteractiveCgnatBridge,
  InteractivePersistenceSim,
} from '../components/InteractiveSlides';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] },
});

export const SLIDES = [
  // 1. Cinematic Black Intro Curtain
  {
    id: 'black-curtain',
    part: 'Standby',
    speaker: 'Group 11',
    duration: '0:00',
    title: 'Black Intro Screen',
    isBlackScreen: true,
    script: '[Black screen standby before recording starts. Press Space or Next to reveal the Grado ni Yano title slide.]',
    render: () => <div className="black-curtain-stage" aria-label="Standby black screen" />,
  },

  // 2. Editorial Asymmetric Title Slide + 3D Product Showcase
  {
    id: 'title',
    part: 'Part 1 · Overview',
    speaker: 'Renan',
    duration: '0:00',
    title: 'Grado ni Yano',
    script:
      'Every semester, USeP students compute their General Weighted Average by hand. They multiply grades by units, add everything up, and hope they did not make a mistake. The result also decides whether they qualify for the Dean’s List. Our solution is Grado ni Yano—a web-based GWA calculator applying official USeP grading rules across all four campuses.',
    render: () => <HeroTitle3D />,
  },

  // 3. 4-Scene 3D Student Storyboard with Dialogues
  {
    id: 'problem-solution',
    part: 'Part 1 · Overview',
    speaker: 'Renan',
    duration: '0:30',
    title: 'The Student Journey',
    script:
      'Every semester, USeP students compute their General Weighted Average by hand. They multiply grades by units, add everything up, and hope they did not make a mistake. Our solution applies the official USeP grading rules, checks Dean’s List eligibility, and covers all four campuses: Obrero, Mintal, Tagum-Mabini, and Malabog.',
    render: () => (
      <div className="slide-story-layout">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            01 — THE STUDENT EXPERIENCE
          </motion.span>
          <motion.h2 className="slide-h2" {...fadeUp(0.1)}>
            No more manual <span className="text-crimson">GWA guesswork.</span>
          </motion.h2>
          <motion.p className="story-lead" {...fadeUp(0.16)}>
            Watch how USeP students go from manual calculations and raw portal grades to instant,
            cloud-saved Dean&apos;s List results.
          </motion.p>
          <div className="mini-stat-row">
            {[
              { num: '4', label: 'Campuses' },
              { num: '11', label: 'Colleges' },
              { num: '71', label: 'Programs' },
              { num: '1,475', label: 'Subjects' },
            ].map((item, idx) => (
              <TiltCard3D key={item.label} className="mini-stat-pill" delay={0.2 + idx * 0.06}>
                <strong>{item.num}</strong>
                <span>{item.label}</span>
              </TiltCard3D>
            ))}
          </div>
        </div>

        <StudentStoryScene />
      </div>
    ),
  },

  // 4. Horizontal 3-Tier Interactive Request Simulator
  {
    id: 'architecture',
    part: 'Part 1 · Architecture',
    speaker: 'Renan',
    duration: '1:05',
    title: 'Three-Tier Cloud System',
    script:
      'The first version only had a frontend. It could calculate, but it could not save anything. For this course, we upgraded it into a full three-tier cloud system: Tier 1 React 19 & Vite 7 frontend, Tier 2 Node.js & Express REST API, and Tier 3 PostgreSQL 16 database.',
    render: () => <InteractiveThreeTier />,
  },

  // 5. Interactive PostgreSQL Schema Explorer
  {
    id: 'repo-schema',
    part: 'Part 1 · Architecture',
    speaker: 'Renan',
    duration: '1:45',
    title: 'Interactive Database Schema',
    script:
      'In our repository, the src folder is the frontend, and the backend folder is the API. Opening database/init.sql, this file defines the five database tables: colleges, programs, semesters, subjects, and saved records.',
    render: () => <InteractiveSchemaExplorer />,
  },

  // 6. Interactive Cold-Start Auto-Seeding Boot Stepper
  {
    id: 'backend-startup',
    part: 'Part 1 · Architecture',
    speaker: 'Renan',
    duration: '2:10',
    title: 'Zero-Setup Auto-Start',
    script:
      'When the backend starts, it first waits until the database is ready. Then it prepares the tables, and if the database is empty, it loads the data for all four campuses automatically. Anyone can deploy the system from scratch without manual setup. Now Paulo will explain where all of this runs.',
    render: () => <InteractiveBootStepper />,
  },

  // 7. Interactive Docker Home Server Vault Blueprint (Part 2 - Paulo)
  {
    id: 'docker-compose',
    part: 'Part 2 · Home Server',
    speaker: 'Paulo',
    duration: '2:30',
    title: 'Home Server Vault',
    script:
      'Instead of renting a cloud provider, we turned our own laptop into a home server. Everything runs in Docker containers managed from a single docker-compose.yml file: grado-db with pgdata volume, grado-backend with health checks, grado-frontend, and grado-proxy. Only Nginx is exposed to the outside.',
    render: () => <InteractiveDockerVault />,
  },

  // 8. Interactive Nginx Reverse Proxy Router Playground
  {
    id: 'nginx-proxy',
    part: 'Part 2 · Networking',
    speaker: 'Paulo',
    duration: '3:15',
    title: 'Nginx Traffic Router',
    script:
      'Nginx acts as a reverse proxy, the single entry point of the system. Normal page requests go to the React frontend. Any request that starts with /api goes to the Express backend. Users only ever see one address, and nobody on the internet can talk to PostgreSQL directly.',
    render: () => <InteractiveNginxRouter />,
  },

  // 9. Animated Terminal: docker compose ps
  {
    id: 'terminal-docker-ps',
    part: 'Part 2 · Home Server',
    speaker: 'Paulo',
    duration: '3:50',
    title: 'Checking Container Health',
    script:
      'Running docker compose ps in the terminal confirms that all four containers are running, and that both the PostgreSQL database and Express backend are marked healthy.',
    render: () => (
      <div className="slide-single-wide">
        <div className="slide-header-inline">
          <div>
            <span className="eyebrow">06 — CONTAINER HEALTH</span>
            <h2 className="slide-h2">
              All four services <span className="text-crimson">running &amp; healthy.</span>
            </h2>
          </div>
          <div className="badge-pair">
            <span className="status-chip ok">
              <CheckCircle2 size={13} /> Database Healthy
            </span>
            <span className="status-chip ok">
              <CheckCircle2 size={13} /> API Healthy
            </span>
          </div>
        </div>

        <AnimatedTerminal
          steps={[
            {
              prompt: 'PS C:\\Project_USeP_Grado>',
              command: 'docker compose ps',
              output: [
                { text: 'NAME             SERVICE    STATUS                  PORTS', tone: 'dim' },
                { text: 'grado-db         db         Up 38 minutes (healthy) 5432/tcp', tone: 'success' },
                { text: 'grado-backend    backend    Up 38 minutes (healthy) 4000/tcp', tone: 'success' },
                { text: 'grado-frontend   frontend   Up 38 minutes           80/tcp', tone: 'info' },
                { text: 'grado-proxy      proxy      Up 38 minutes           0.0.0.0:8080->80/tcp', tone: 'accent' },
              ],
            },
          ]}
        />
      </div>
    ),
  },

  // 10. Interactive CGNAT vs Tailscale Funnel Bridge
  {
    id: 'tailscale-cgnat',
    part: 'Part 2 · Networking',
    speaker: 'Paulo',
    duration: '4:15',
    title: 'Bypassing ISP CGNAT',
    script:
      'Many home connections use Carrier-Grade NAT, or CGNAT, so traditional port forwarding does not work. We solved this with Tailscale: first, an encrypted WireGuard mesh; second, Tailscale Funnel publishes the site to the public internet with automatic DNS and HTTPS—without opening a single router port. Now Earl will show everything working live.',
    render: () => <InteractiveCgnatBridge />,
  },

  // 11. LIVE EMBEDDED DEMO (Part 3 - Earl)
  {
    id: 'live-demo',
    part: 'Part 3 · Live Demo',
    speaker: 'Earl',
    duration: '5:00',
    title: 'Live System Demo',
    script:
      'To prove this is truly public, we open https://laptop-4guejiuv.tail2bfb41.ts.net right here—served live over HTTPS from our home laptop. Enter a student name, select college, program, and semester, input grades (1.00, 1.25, 1.50), click Show Computation, Calculate My GWA, and Save to Cloud DB.',
    render: () => (
      <div className="slide-demo-full">
        <LiveDemoFrame initialDevice="desktop" />
      </div>
    ),
  },

  // 12. LIVE /api/health Telemetry
  {
    id: 'live-health',
    part: 'Part 3 · Live Demo',
    speaker: 'Earl',
    duration: '5:45',
    title: 'Live System Health',
    script:
      'This is the live /api/health endpoint. It confirms that the Express backend is running, PostgreSQL is connected, and reports the exact number of colleges, programs, subjects, and saved GWA records in real time.',
    render: () => (
      <div className="slide-single-wide">
        <div className="slide-header-inline">
          <div>
            <span className="eyebrow">07 — LIVE STATUS</span>
            <h2 className="slide-h2">
              Real-time check of <span className="text-crimson">/api/health</span>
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

  // 13. Interactive Persistence Restart Simulator
  {
    id: 'persistence-test',
    part: 'Part 3 · Live Demo',
    speaker: 'Earl',
    duration: '6:40',
    title: 'Data Persistence Proof',
    script:
      'Does the data really persist? We run docker compose restart db backend. While they restart, remember that the data lives in the Docker volume pgdata, not inside the container. When we refresh the app, the saved GWA record is still there.',
    render: () => <InteractivePersistenceSim />,
  },

  // 14. Automated Verification Script Terminal
  {
    id: 'verify-script',
    part: 'Part 3 · Live Demo',
    speaker: 'Earl',
    duration: '7:20',
    title: 'Automated Verification',
    script:
      'Finally, we run our verification script against the public link. It automatically checks Docker containers, tests GET /api/health, GET /api/colleges, and runs a full POST -> GET -> DELETE cycle against PostgreSQL. All checks passed.',
    render: () => (
      <div className="slide-single-wide">
        <div className="slide-header-inline">
          <div>
            <span className="eyebrow">09 — FINAL VERIFICATION</span>
            <h2 className="slide-h2">
              One command tests the <span className="text-crimson">entire system.</span>
            </h2>
          </div>
          <span className="status-chip ok">
            <CheckCircle2 size={13} /> All Checks Passed
          </span>
        </div>

        <AnimatedTerminal
          steps={[
            {
              prompt: 'PS C:\\Project_USeP_Grado>',
              command: '.\\scripts\\verify-deployment.ps1 -BaseUrl "https://laptop-4guejiuv.tail2bfb41.ts.net"',
              output: [
                { text: '=== Verifying Grado ni Yano Deployment ===', tone: 'accent' },
                { text: '1. Docker containers ...   4 / 4 running (db & backend healthy)', tone: 'info' },
                { text: '2. GET /api/health ...     status: ok | database: connected', tone: 'success' },
                { text: '3. GET /api/colleges ...   11 colleges returned', tone: 'success' },
                { text: '4. POST -> GET -> DELETE   PostgreSQL round-trip verified', tone: 'default' },
                { text: 'All deployment checks PASSED!', tone: 'success' },
              ],
            },
          ]}
        />
      </div>
    ),
  },

  // 15. Closing Slide
  {
    id: 'closing',
    part: 'Closing',
    speaker: 'Earl · Group 11',
    duration: '8:00',
    title: 'Thank You',
    script:
      'To summarize, Grado ni Yano shows how containers, a reverse proxy, network isolation, tunneling, DNS, HTTPS, and persistent storage work together in a home-hosted cloud system. It started as a simple calculator, and now it is a real, deployed, three-tier application that any USeP student can use from anywhere. Thank you for watching.',
    render: () => (
      <div className="slide-grid-2 align-center">
        <div className="slide-col">
          <motion.span className="eyebrow" {...fadeUp(0.05)}>
            ICE 415 · CLOUD COMPUTING
          </motion.span>
          <motion.h2 className="slide-h2 closing-h2" {...fadeUp(0.1)}>
            Simple to use. <span className="text-crimson">Cloud-ready underneath.</span>
          </motion.h2>

          <motion.p className="closing-conclusion" {...fadeUp(0.14)}>
            What started as a simple GWA calculator is now a real, self-hosted cloud system—helping
            every USeP student check their grades and Dean&apos;s List standing accurately from any
            phone or browser, anywhere.
          </motion.p>

          <div className="pillar-grid compact-pillars">
            {[
              { icon: Layers, label: 'Containers' },
              { icon: Server, label: 'Reverse Proxy' },
              { icon: ShieldCheck, label: 'Isolation' },
              { icon: Network, label: 'Tunneling' },
              { icon: Globe, label: 'DNS & HTTPS' },
              { icon: HardDrive, label: 'Persistence' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <TiltCard3D key={item.label} className="pillar-chip" delay={0.18 + idx * 0.05} intensity={8}>
                  <Icon size={15} className="text-crimson" />
                  <span>{item.label}</span>
                </TiltCard3D>
              );
            })}
          </div>

          <motion.div className="closing-links left-align" {...fadeUp(0.36)}>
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
              <span>Project_Grado_ni_Yano</span>
            </a>
          </motion.div>

          <motion.p className="closing-thanks" {...fadeUp(0.42)}>
            Kent Paulo Delgado · John Renan Labay · Earl Josh Delgado
          </motion.p>
        </div>

        <ClosingStudent3D />
      </div>
    ),
  },
];
