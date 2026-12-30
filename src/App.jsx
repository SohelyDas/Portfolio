import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Eye } from 'lucide-react';
import gsap from 'gsap';
import {
  Sun,
  Moon,
  Menu,
  X,
  Code2,
  Terminal as TerminalIcon,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  Download,
  CornerDownLeft,
  Scan,
  Activity,
  CalendarDays,
  Braces,
  Database,
  Globe,
  GitBranch,
  BookOpen,
  Music,
  Drama,
  PenLine,
  Copy,
  Check
} from 'lucide-react';
const links = {
  github: 'https://github.com/SohelyDas',
  linkedin: 'https://www.linkedin.com/in/sohely-das-27977332/',
  leetcode: 'https://leetcode.com/u/Sohely_Das/',
  email: 'sohelydas1996@gmail.com'
};
const projects = [
  {
    name: 'Pothole Detection',
    sub: 'Road damage detection & segmentation',
    type: 'Computer vision',
    status: 'Deployed',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Streamlit'],
    desc: 'A road-safety application that identifies potholes in uploaded images, outlines their shape and classifies severity.',
    details: [
      'Trained a single-class YOLOv8 segmentation model on a cleaned public dataset using Colab GPU.',
      'Built an interactive Streamlit interface for image upload and severity classification.',
      'Integrated a Google Forms reporting workflow.'
    ],
    github: 'https://github.com/SohelyDas/pothole-detection-system',
    demo: 'https://pothole-detection-system-sohelydas.streamlit.app/'
  },
  {
    name: 'StudyFlow',
    sub: 'Browser-based study planner',
    type: 'Web development',
    status: 'Completed',
    stack: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    desc: 'A responsive study planner that keeps tasks and schedules in the browser across sessions.',
    details: [
      'Built from scratch as a fourth-semester academic minor project.',
      'Implemented persistent browser storage without a backend.',
      'Focused on responsive layouts and everyday usability.'
    ],
    github: 'https://github.com/SohelyDas/study-flow_app'
  },
  {
    name: 'PulseWatch',
    sub: 'Website uptime monitoring',
    type: 'Backend engineering',
    status: 'In development',
    stack: ['Node.js', 'Express.js', 'PostgreSQL', 'REST API'],
    desc: 'A monitoring system designed to check website availability, report errors and store monitor information.',
    details: [
      'Developed website status checks and Express API endpoints.',
      'Integrated PostgreSQL for monitor persistence.',
      'Continuing to refine monitor management and history.'
    ],
    github: 'https://github.com/SohelyDas/pulsewatch-monitoring'
  },
  {
    name: 'StudyBuddy AI',
    sub: 'AI-powered learning workspace',
    type: 'Generative AI',
    status: 'Deployed',
    stack: ['Python', 'Gemini API', 'Streamlit', 'PyMuPDF', 'SQLite'],
    desc: 'An intelligent learning workspace that transforms complex topics and study materials into clear explanations, interactive quizzes and personalized study plans.',
    details: [
      'Integrated Gemini 3.1 Flash-Lite API with a measured standalone API response time of 1.35 seconds.',
      'Implemented structured API error handling and graceful fallbacks for reliable study workflows.',
      'Added light and dark theme support alongside PyMuPDF document extraction and SQLite persistence.',
      'Built an interactive Streamlit workspace with AI Tutor explanations, quizzes and personalized study plans.'
    ],
    github: 'https://github.com/SohelyDas/StudyBuddy',
    demo: 'https://studybuddy-ai.streamlit.app/'
  }
];
const skills = [
  {
    name: 'Programming',
    icon: Braces,
    items: ['C++', 'Python', 'JavaScript'],
    text: 'Problem solving, data structures, algorithms and everyday scripting.'
  },
  {
    name: 'Web',
    icon: Globe,
    items: ['HTML', 'CSS', 'React', 'JavaScript', 'LocalStorage'],
    text: 'Responsive interfaces, component-based UI and browser interactions.'
  },
  {
    name: 'Backend',
    icon: Database,
    items: ['Node.js', 'Express.js', 'PostgreSQL', 'SQL', 'REST APIs'],
    text: 'Building APIs, database integration and monitoring workflows.'
  },
  {
    name: 'Computer vision',
    icon: Scan,
    items: ['YOLOv8', 'OpenCV', 'Streamlit', 'Pandas'],
    text: 'Image segmentation, preprocessing and applied AI prototypes.'
  },
  {
    name: 'Tools',
    icon: GitBranch,
    items: ['Git', 'GitHub', 'VS Code', 'Colab', 'Jupyter'],
    text: 'Version control, debugging, experimentation and collaboration.'
  }
];
const community = [
  [
    'ByteMonk',
    'Public Relations Lead',
    'Outreach, event promotion and technical community participation.'
  ],
  ['GDG on Campus', 'Organizer', 'Developer events and peer learning at GCECT.'],
  ['Kothopokothon', 'Lead', 'Drama, recitation and creative collaboration.'],
  ['Pratibimba 4.0', 'Chief Editor', 'Editorial planning and college magazine publication.']
];
function Socials() {
  return (
    <div className="socials">
      <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <Github size={19} /> GitHub
      </a>
      <a href={links.linkedin} target="_blank" rel="noreferrer">
        <Linkedin size={18} /> LinkedIn
      </a>
      <a href={links.leetcode} target="_blank" rel="noreferrer">
        <Code2 size={19} /> LeetCode
      </a>
    </div>
  );
}
function ProjectArt({ index }) {
  return (
    <div
      className={'art art-' + index}
      aria-label="Illustrative project concept, not an actual screenshot"
    >
      <div className="art-bar">
        <i />
        <i />
        <i />
        <span>
          {
            [
              'vision / road scan',
              'monitor / overview',
              'planner / workspace',
              'intelligence / learning'
            ][index]
          }
        </span>
      </div>
      {index === 0 ? (
        <div className="road">
          <div className="roadline" />
          <div className="pothole">
            <span>pothole</span>
          </div>
          <div className="scanlabel">
            <Scan size={20} /> Segmentation preview
          </div>
          <div className="severity">Severity · example</div>
        </div>
      ) : index === 1 ? (
        <div className="monitor">
          <div className="monitor-title">
            <Activity /> Monitor overview
          </div>
          <div className="monitor-stat">
            <span>Example website</span>
            <b>UP</b>
          </div>
          <div className="bars">
            {Array.from({ length: 29 }, (_, i) => (
              <i key={i} style={{ height: 25 + ((i * 17) % 53) + '%' }} />
            ))}
          </div>
          <div className="monitor-stat">
            <span>Response history</span>
            <span>Illustrative data</span>
          </div>
        </div>
      ) : index === 2 ? (
        <div className="planner">
          <div className="planner-title">
            <CalendarDays /> My week
          </div>
          <div className="week">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <span className={i === 2 ? 'chosen' : ''} key={i}>
                {d}
                <b>{i + 1}</b>
              </span>
            ))}
          </div>
          {['Revise DSA', 'Work on project', 'Review notes'].map((s, i) => (
            <div className="task" key={s}>
              <span>{i === 0 ? '✓' : '○'}</span>
              {s}
            </div>
          ))}
        </div>
      ) : (
        <div className="studybuddy">
          <aside className="sb-sidebar" aria-hidden="true">
            <div className="sb-brand">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <rect x="2" y="2.5" width="12" height="11" rx="2" stroke="#9fc78b" strokeWidth="1.4" />
                <path d="M5.5 6h5M5.5 8.5h3.5M5.5 11h2" stroke="#eef0e6" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              <span>StudyBuddy</span>
            </div>
            <ul className="sb-nav">
              <li>
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                  <rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                  <rect x="9" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                  <rect x="2" y="9" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                  <rect x="9" y="9" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
                </svg>
                <span>Overview</span>
              </li>
              <li className="sb-active">
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                  <path d="M3 4.5a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 13 4.5v5a1.5 1.5 0 0 1-1.5 1.5H7l-3 2.5V11h-.5A1.5 1.5 0 0 1 3 9.5v-5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
                <span>AI Tutor</span>
              </li>
              <li>
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                  <path d="M4 2.5h5l3 3V13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                  <path d="M9 2.5V6h3" stroke="currentColor" strokeWidth="1.4" />
                </svg>
                <span>Documents</span>
              </li>
              <li>
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
                  <path d="m5.8 8 1.6 1.6 3.1-3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Quiz Studio</span>
              </li>
              <li>
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                  <rect x="2.5" y="3.5" width="11" height="10" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                <span>Study Planner</span>
              </li>
            </ul>
          </aside>
          <div className="sb-main">
            <div className="sb-prompt">
              <span className="sb-prompt-label">&gt;</span>
              <span className="sb-prompt-text">Explain binary search</span>
              <i className="sb-cursor" />
              <span className="sb-send" aria-hidden="true">
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
            <div className="sb-response">
              <div className="sb-response-head">
                <span className="sb-status-dot" />
                <span>AI Tutor</span>
                <span className="sb-latency">1.35s</span>
              </div>
              <div className="sb-lines">
                <i className="w-92" />
                <i className="w-78 sb-pulse" />
                <i className="w-60 sb-pulse-delay" />
              </div>
              <svg className="sb-diagram" viewBox="0 0 210 31" role="presentation" aria-hidden="true">
                {[2, 5, 8, 12, 16, 23].map((val, idx) => (
                  <g key={val} transform={`translate(${idx * 35}, 1)`}>
                    <rect
                      x="0"
                      y="0"
                      width="30"
                      height="19"
                      rx="3"
                      className={idx === 2 ? 'sb-cell-mid' : 'sb-cell'}
                    />
                    <text
                      x="15"
                      y="13"
                      textAnchor="middle"
                      className={idx === 2 ? 'sb-cell-text-mid' : 'sb-cell-text'}
                    >
                      {val}
                    </text>
                  </g>
                ))}
                <text x="85" y="29" textAnchor="middle" className="sb-mid-tag">
                  mid
                </text>
              </svg>
            </div>
            <div className="sb-cards">
              <div className="sb-mini-card">
                <div className="sb-mini-head">
                  <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                    <path d="M4 2.5h5l3 3V13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z" stroke="#9fc78b" strokeWidth="1.4" />
                    <path d="M5.5 8h5M5.5 10.5h3.5" stroke="#c8d4c3" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                  <span>Doc Summary</span>
                </div>
                <div className="sb-mini-lines">
                  <i className="w-90" />
                  <i className="w-65" />
                </div>
                <span className="sb-mini-meta">notes.pdf · 3 key points</span>
              </div>
              <div className="sb-mini-card">
                <div className="sb-mini-head">
                  <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="5.5" stroke="#9fc78b" strokeWidth="1.4" />
                    <path d="m5.8 8 1.5 1.5 3-3" stroke="#eef0e6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>Quiz Studio</span>
                </div>
                <div className="sb-quiz-row">
                  <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
                    <circle cx="14" cy="14" r="10.5" fill="none" stroke="#384a3c" strokeWidth="3" />
                    <circle
                      cx="14"
                      cy="14"
                      r="10.5"
                      fill="none"
                      stroke="#9fc78b"
                      strokeWidth="3"
                      strokeDasharray="52 66"
                      strokeLinecap="round"
                      transform="rotate(-90 14 14)"
                    />
                    <text x="14" y="17" textAnchor="middle" className="sb-ring-text">
                      4/5
                    </text>
                  </svg>
                  <div className="sb-quiz-meta">
                    <b>O(log n)</b>
                    <span>Active recall</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <small className="art-caption">Concept illustration</small>
    </div>
  );
}
function ProjectGallery() {
  const [index, setIndex] = useState(0),
    [detail, setDetail] = useState(null);
  const dialog = useRef(null);
  const p = projects[index];
  useEffect(() => {
    if (detail !== null && !dialog.current.open) dialog.current.showModal();
  }, [detail]);
  function close() {
    dialog.current.close();
    setDetail(null);
  }
  return (
    <section id="work" className="section">
      <div className="section-title">
        <div>
          <span className="kicker">Selected work</span>
          <h2>
            Things I’ve built<span>.</span>
          </h2>
        </div>
        <div className="gallery-controls">
          <button
            aria-label="Previous project"
            onClick={() => setIndex((index + projects.length - 1) % projects.length)}
          >
            <ChevronLeft />
          </button>
          <span>
            {index + 1} / {projects.length}
          </span>
          <button
            aria-label="Next project"
            onClick={() => setIndex((index + 1) % projects.length)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="project-tabs" role="group" aria-label="Choose project">
        {projects.map((x, i) => (
          <button
            className={i === index ? 'selected' : ''}
            aria-pressed={i === index}
            key={x.name}
            onClick={() => setIndex(i)}
          >
            {x.name}
          </button>
        ))}
      </div>
      <motion.div
        key={index}
        className="project-stage"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <ProjectArt
          index={['Pothole Detection', 'PulseWatch', 'StudyFlow', 'StudyBuddy AI'].indexOf(p.name)}
        />
        <div className="project-info">
          <span className="kicker">
            {p.type} / {p.status}
          </span>
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
          <div className="tags">
            {p.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <button className="primary" onClick={() => setDetail(index)}>
            Explore project <ArrowRight size={18} />
          </button>
          <a href={p.github} target="_blank" rel="noreferrer" className="textlink">
            <Github size={18} /> Source
          </a>
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer" className="textlink">
              Live demo
            </a>
          )}
        </div>
      </motion.div>
      <dialog
        ref={dialog}
        onClose={() => setDetail(null)}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        aria-labelledby="detail-title"
      >
        {detail !== null && (
          <div className="dialog-inner">
            <button className="close" onClick={close} aria-label="Close project details">
              <X />
            </button>
            <span className="kicker">{projects[detail].status}</span>
            <h2 id="detail-title">{projects[detail].name}</h2>
            <p>{projects[detail].desc}</p>
            <h3>What I worked on</h3>
            <ul>
              {projects[detail].details.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="tags">
              {projects[detail].stack.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
            <a className="primary" href={projects[detail].github} target="_blank" rel="noreferrer">
              View repository
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}
function Terminal() {
  const [value, setValue] = useState(''),
    [out, setOut] = useState([{ text: 'Welcome! Type help to explore my portfolio.' }]);
  const end = useRef(null);
  const cmds = {
    help: 'about · skills · projects · education · contact · hobbies · clear',
    about: 'Sohely Das — third-year CSE undergraduate, developer and community organizer.',
    skills: ' C++ / Python / JavaScript / React / Node.js / PostgreSQL / YOLOv8 / DSA',
    projects: projects.map((x) => x.name + ' — ' + x.status).join('\n'),
    education: 'GCECT | B.Tech CSE | 2024–2028 | CGPA 9.17/10',
    contact: links.email + ' | github.com/SohelyDas',
    hobbies: 'Drama, recitation, creative writing and ukulele.'
  };
  function run(v) {
    const c = v.trim().toLowerCase();
    if (!c) return;
    setOut((prev) =>
      c === 'clear' ? [] : [...prev, { cmd: c, text: cmds[c] || 'Unknown command. Try help.' }]
    );
    setValue('');
  }
  useEffect(() => {
    if (end.current) end.current.parentElement.scrollTop = end.current.parentElement.scrollHeight;
  }, [out]);
  return (
    <div className="terminal">
      <div className="terminal-bar">
        <span className="lights">
          <i />
          <i />
          <i />
        </span>
        <span>sohely@portfolio:~</span>
        <TerminalIcon size={17} />
      </div>
      <div className="terminal-output" role="log" aria-live="polite">
        {out.map((x, i) => (
          <div key={i}>
            {x.cmd && <b>❯ {x.cmd}</b>}
            <p>{x.text}</p>
          </div>
        ))}
        <div ref={end} />
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
        }}
      >
        <label htmlFor="command">❯</label>
        <input
          id="command"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type a command"
          autoComplete="off"
        />
        <button aria-label="Run command" type="submit">
          <CornerDownLeft size={19} />
        </button>
      </form>
      <div className="commands">
        {['help', 'projects', 'skills', 'clear'].map((c) => (
          <button key={c} onClick={() => run(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
function Skills() {
  const [active, setActive] = useState(0);
  const item = skills[active];
  return (
    <section id="skills" className="section">
      <span className="kicker">My toolkit</span>
      <h2>
        Curiosity meets code<span>.</span>
      </h2>
      <div className="skills-layout">
        <div className="skill-menu">
          {skills.map((s, i) => (
            <button
              key={s.name}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={active === i ? 'selected' : ''}
            >
              <s.icon size={22} />
              {s.name}
              <ChevronRight size={16} />
            </button>
          ))}
        </div>
        <motion.div
          className="skill-display"
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <item.icon size={42} />
          <h3>{item.name}</h3>
          <p>{item.text}</p>
          <div className="skill-chips">
            {item.items.map((s) => (
              <motion.span whileHover={{ y: -5, rotate: -2 }} key={s}>
                {s}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light'),
    [menu, setMenu] = useState(false),
    [copied, setCopied] = useState(false),
    [focus, setFocus] = useState('build');
  const hero = useRef(null),
    reduce = useReducedMotion();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('sd-theme', theme);
    } catch {}
  }, [theme]);
  useEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(
      () =>
        gsap.from('.letter', {
          yPercent: 105,
          opacity: 0,
          stagger: 0.045,
          duration: 0.7,
          ease: 'power3.out'
        }),
      hero
    );
    return () => ctx.revert();
  }, [reduce]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = 'mailto:' + links.email;
    }
  }
  const workbench = {
    build: [
      'Currently building',
      'PulseWatch',
      'Website uptime monitoring with Node.js and PostgreSQL.'
    ],
    learn: [
      'Currently learning',
      'DSA & backend',
      'Linked lists, problem solving and API development.'
    ],
    community: [
      'Beyond the keyboard',
      'Tech communities',
      'Organizing, writing and collaborating with fellow students.'
    ]
  };
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header>
        <div className="nav">
          <a className="logo" href="#home" aria-label="Sohely Das home">
            It's me
          </a>
          <nav className={menu ? 'open' : ''} aria-label="Main navigation">
            {[
              ['Work', 'work'],
              ['Skills', 'skills'],
              ['About', 'about'],
              ['Contact', 'contact']
            ].map(([x, id]) => (
              <a key={id} href={'#' + id} onClick={() => setMenu(false)}>
                {x}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="resume" href="./resume.pdf" download="Sohely_Das_Resume.pdf">
              <Download size={17} /> <span>Resume</span>
            </a>
            <button
              className="theme"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={21} /> : <Moon size={21} />}
            </button>
            <button
              className="mobile-menu"
              aria-expanded={menu}
              aria-label="Toggle menu"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <section id="home" className="hero section" ref={hero}>
          <div className="hero-copy">
            <span className="availability">
              <i /> Open to internships
            </span>
            <p className="hello">Hello, I’m</p>
            <h1 aria-label="Sohely Das">
              {['Sohely', 'Das.'].map((x) => (
                <span className="word" key={x}>
                  {[...x].map((c, i) => (
                    <motion.span
                      aria-hidden="true"
                      className="letter"
                      whileHover={reduce ? {} : { y: -10, rotate: i % 2 ? 5 : -5 }}
                      key={i}
                    >
                      {c}
                    </motion.span>
                  ))}
                </span>
              ))}
            </h1>
            <p className="role">CSE undergraduate & software developer</p>
            <p className="intro">I build software, explore computer vision and learn by solving real problems. </p>
            <div className="hero-actions">
              <a className="primary" href="#work">
                Explore my work
              </a>
              <a className="textlink" href="#contact">
                Let’s connect
              </a>
            </div>
            <Socials />
          </div>
          <div className="workbench">
            <div className="workbench-top">
              <Code2 size={20} />
              <span>My workspace</span>
              <span className="online">● active</span>
            </div>
            <div className="workbench-screen">
              <div className="orbit-ring ring1" />
              <div className="orbit-ring ring2" />
              <div className="orbital-core">
                <Braces size={52} />
              </div>
              <motion.button
                whileHover={{ scale: 1.12 }}
                className={'orbit-node node-a ' + (focus === 'build' ? 'active' : '')}
                onClick={() => setFocus('build')}
              >
                <Activity /> Build
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.12 }}
                className={'orbit-node node-b ' + (focus === 'learn' ? 'active' : '')}
                onClick={() => setFocus('learn')}
              >
                <BookOpen /> Learn
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.12 }}
                className={'orbit-node node-c ' + (focus === 'community' ? 'active' : '')}
                onClick={() => setFocus('community')}
              >
                <Globe /> Connect
              </motion.button>
            </div>
            <div className="workspace-readout" aria-live="polite">
              <span className="kicker">{workbench[focus][0]}</span>
              <h3>{workbench[focus][1]}</h3>
              <p>{workbench[focus][2]}</p>
            </div>
          </div>
        </section>
        <div className="ticker">
          <div>
            Software development <span>✳</span> Computer vision <span>✳</span> Data structures &
            algorithms <span>✳</span> Community <span>✳</span>
          </div>
        </div>
        <ProjectGallery />
        <Skills />
        <section id="about" className="section about">
          <div>
            <span className="kicker">A little about me</span>
            <h2>
              More than code<span>.</span>
            </h2>
            <p>
              I’m a third-year B.Tech student at Government College of Engineering and Ceramic
              Technology, Kolkata. I enjoy building practical applications and learning how systems
              work, from the interface to the database.
            </p>
            <div className="education">
              <span>2024 — 2028 (expected)</span>
              <h3>B.Tech · Computer Science & Engineering</h3>
              <p>GCECT, Kolkata</p>
              <strong>
                9.17 <small>/ 10 CGPA</small>
              </strong>
            </div>
            <h3>Off the keyboard</h3>
            <div className="hobbies">
              {[
                [Drama, 'Drama & recitation'],
                [PenLine, 'Creative writing'],
                [Music, 'Ukulele']
              ].map(([Icon, s]) => (
                <motion.div
                  drag
                  dragConstraints={{ top: -12, bottom: 12, left: -12, right: 12 }}
                  dragElastic={0.12}
                  dragSnapToOrigin
                  whileHover={{ rotate: -3 }}
                  key={s}
                >
                  <Icon size={24} />
                  {s}
                </motion.div>
              ))}
            </div>
          </div>
          <div>
            <span className="kicker">Explore with commands</span>
            <Terminal />
          </div>
        </section>
        <section className="section community">
          <span className="kicker">Community & leadership</span>
          <h2>
            Building together<span>.</span>
          </h2>
          <div className="community-list">
            {community.map(([org, role, desc]) => (
              <details key={org}>
                <summary>
                  <span>{org}</span>
                  <strong>{role}</strong>
                  <span className="plus">+</span>
                </summary>
                <p>{desc}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="contact" className="section contact">
          <span className="kicker">Get in touch</span>
          <h2>
            Let’s make
            <br />
            something good<span>.</span>
          </h2>
          <p>
            Open to software engineering, frontend, Python and computer vision internship
            opportunities.
          </p>
          <div className="contact-actions">
            <a className="primary" href={'mailto:' + links.email}>
              <Mail size={20} /> Email me
            </a>
            <button className="secondary" onClick={copy}>
              {copied ? <Check size={18} /> : <Copy size={18} />}{' '}
              {copied ? 'Copied!' : 'Copy email'}
            </button>
            <div className="resume-buttons">
              <a
                className="secondary"
                href="./resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Eye size={18} /> View Resume
              </a>

              <a className="primary" href="./resume.pdf" download="Sohely_Das_Resume.pdf">
                <Download size={18} /> Download Resume
              </a>
            </div>
          </div>
          <a className="email" href={'mailto:' + links.email}>
            {links.email}
          </a>
          <Socials />
        </section>
      </main>
      <footer>
        <span>© {new Date().getFullYear()} Sohely Das</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
export default App;
