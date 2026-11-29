
import React from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
  BrainCircuit,
  Workflow,
  Network,
  ShieldCheck,
  FileText,
  ExternalLink,
  Sparkles,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  Menu
} from 'lucide-react';
import './styles.css';

const projects = [
  {
    n: '01',
    type: 'LLM ALIGNMENT · REINFORCEMENT LEARNING',
    title: 'RLHF for LLM Alignment',
    desc: 'An end-to-end SFT → reward modeling → PPO pipeline to align GPT-2 with human preferences, using LoRA and preference data from Anthropic HH-RLHF.',
    tags: ['PyTorch', 'TRL', 'PPO', 'PEFT / LoRA'],
    metric: '72% human-preference win rate',
    repo: 'Reinforcement-Learning-Based-Fine-Tuning-of-Large-Language-Model-',
    icon: BrainCircuit
  },
  {
    n: '02',
    type: 'AGENTIC AI · RETRIEVAL AUGMENTED GENERATION',
    title: 'Multi-Agent Conversational AI',
    desc: 'A LangGraph-based conversational system with structured routing, external tools, FAISS retrieval, and thread-aware memory for multi-session conversations.',
    tags: ['LangGraph', 'LangChain', 'FAISS', 'MCP'],
    metric: '4+ integrated tools',
    repo: 'Lang-Graph',
    icon: Workflow
  },
  {
    n: '03',
    type: 'GRAPH MACHINE LEARNING · RECOMMENDATION',
    title: 'Academic Paper Recommendation',
    desc: 'A GCN-powered recommendation system that learns compact paper embeddings and ranks relevant research with configurable year, citation, and venue filters.',
    tags: ['PyTorch Geometric', 'GCN', 'NetworkX', 'Streamlit'],
    metric: 'Top-5 paper recommendations',
    repo: 'AI-powered-academic-paper-recommendation-system-using-Graph-Neural-Networks-GNN-',
    icon: Network
  },
  {
    n: '04',
    type: 'NLP · MISINFORMATION DETECTION',
    title: 'Social Media Misinformation Detection',
    desc: 'Compared classical machine-learning baselines with transformer-based text classification on the Constraint@AAAI-2021 dataset.',
    tags: ['NLP', 'BERT', 'Hugging Face', 'scikit-learn'],
    metric: '97% accuracy · 0.975 F1',
    repo: 'Social-Media-Misinformation-Classification-using-Classical-ML-and-BERT-',
    icon: ShieldCheck
  }
];

const skills = [
  'Python', 'C / C++', 'SQL', 'PyTorch', 'Hugging Face',
  'Transformers', 'PEFT / LoRA', 'LangGraph', 'LangChain',
  'FAISS', 'scikit-learn', 'TensorFlow', 'FastAPI',
  'Docker', 'PostgreSQL', 'MongoDB', 'Redis', 'AWS',
  'MLflow', 'Git'
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 }
  }
};

function SectionHead({ eyebrow, title, number }) {
  return (
    <div className="section-head">
      <span className="eyebrow">{number} / {eyebrow}</span>
      <h2>{title}</h2>
    </div>
  );
}

function App() {
  const [menu, setMenu] = React.useState(false);

  return (
    <div className="app">
      <div className="grain" />

      <header className="nav wrap">
        <a className="brand" href="#home">AB<span>.</span></a>

        <button
          className="menu-btn"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle navigation"
        >
          <Menu size={20} />
        </button>

        <nav className={menu ? 'nav-links open' : 'nav-links'}>
          {['About', 'Experience', 'Projects', 'Research', 'Contact'].map(x => (
            <a
              key={x}
              href={'#' + x.toLowerCase()}
              onClick={() => setMenu(false)}
            >
              {x}
            </a>
          ))}
          <a className="nav-resume" href="/resume.pdf" target="_blank">
            Resume <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <div className="status">
              <span /> AVAILABLE FOR BUILDING WHAT'S NEXT
            </div>

            <p className="hero-kicker">HELLO, I'M</p>

            <h1>
              Akash<br />
              <span>Badhautiya.</span>
            </h1>

            <p className="hero-sub">
              AI Engineer focused on building <em>intelligent systems</em> —
              from language models and agentic workflows to practical machine
              learning applications.
            </p>

            <div className="hero-actions">
              <a className="btn primary" href="#projects">
                Explore my work <ArrowUpRight size={16} />
              </a>
              <a className="btn secondary" href="#contact">
                Get in touch <Mail size={15} />
              </a>
            </div>

            <div className="hero-social">
              <a
                href="https://github.com/AkashBadhautiya"
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={17} /> GitHub
              </a>

              <a
                href="https://linkedin.com/in/badhautiyaakash"
                target="_blank"
                rel="noreferrer"
              >
                <BriefcaseBusiness size={17} /> LinkedIn
              </a>

              <span><MapPin size={16} /> India</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="core">
              <BrainCircuit size={74} strokeWidth={1} />
              <span>INTELLIGENCE<br />IN MOTION</span>
            </div>

            <div className="float-card card-a">
              <span className="tiny-dot" /> LLMs & AGENTS
            </div>
            <div className="float-card card-b">01 <span>BUILD</span></div>
            <div className="float-card card-c">ML <span>RESEARCH</span></div>
            <div className="art-caption">THINK · BUILD · ITERATE</div>
          </div>

          <a className="scroll-cue" href="#about">
            <ArrowDown size={15} /> SCROLL TO EXPLORE
          </a>
        </section>

        {/* INTRO STRIP */}
        <section className="intro-strip">
          <div className="wrap strip-inner">
            <span>ARTIFICIAL INTELLIGENCE</span>
            <i>✳</i>
            <span>MACHINE LEARNING</span>
            <i>✳</i>
            <span>LLM APPLICATIONS</span>
            <i>✳</i>
            <span>AGENTIC SYSTEMS</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section wrap" id="about">
          <SectionHead
            number="01"
            eyebrow="A LITTLE ABOUT ME"
            title="Curiosity, meet engineering."
          />

          <div className="about-grid">
            <div className="about-lead">
              <p className="big-copy">
                I turn complex ideas into <span>useful technology.</span>
              </p>

              <p className="body-copy">
                I'm an AI engineer with a Master's background in Artificial
                Intelligence from IIT Kharagpur. I enjoy working across the
                stack — understanding a problem, experimenting with models,
                engineering reliable systems, and bringing ideas into usable
                applications.
              </p>

              <p className="body-copy">
                My interests include large language models, reinforcement
                learning, NLP, graph machine learning, and AI agents. I value
                thoughtful experimentation, clear engineering, and learning
                by building.
              </p>
            </div>

            <div className="about-facts">
              <div>
                <span className="fact-label">EDUCATION</span>
                <strong>M.Tech, Artificial Intelligence</strong>
                <small>
                  Indian Institute of Technology, Kharagpur · GPA 8.09/10
                </small>
              </div>

              <div>
                <span className="fact-label">UNDERGRADUATE</span>
                <strong>B.Tech, Computer Science</strong>
                <small>
                  Galgotias College of Engineering and Technology · GPA 7.63/10
                </small>
              </div>

              <div>
                <span className="fact-label">CURRENT FOCUS</span>
                <strong>Applied AI & intelligent systems</strong>
                <small>LLMs · Agentic AI · Machine Learning</small>
              </div>

              <div>
                <span className="fact-label">MILESTONE</span>
                <strong>GATE 2024 · 98.2 percentile</strong>
                <small>Computer Science and Information Technology</small>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section section-alt" id="experience">
          <div className="wrap">
            <SectionHead
              number="02"
              eyebrow="WHERE I'VE WORKED"
              title="Experience that compounds."
            />

            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-date">SEP 2026 — PRESENT</div>
                <div className="timeline-marker" />

                <div className="timeline-content">
                  <div className="timeline-top">
                    <div>
                      <h3>Technical Lead</h3>
                      <p className="company">
                        HCLTech <span>· Job Profile: AI Engineer II · Noida, India</span>
                      </p>
                    </div>
                    <span className="work-tag">CURRENT</span>
                  </div>

                  <p className="body-copy">
                    Working in the AI engineering space, bringing together
                    software development and applied AI. Role details and
                    selected work will be expanded as projects progress.
                  </p>
                </div>
              </article>

              <article className="timeline-item">
                <div className="timeline-date">MAY 2025 — NOV 2025</div>
                <div className="timeline-marker" />

                <div className="timeline-content">
                  <h3>Analyst Intern</h3>
                  <p className="company">
                    HSBC <span>· Chennai, India</span>
                  </p>

                  <ul>
                    <li>
                      Engineered a Python ETL and validation pipeline for
                      15+ global sites, standardizing multi-schema financial
                      data into ML-ready datasets.
                    </li>
                    <li>
                      Improved reconciliation precision from 98% to 99%+
                      and reduced manual verification by 90%+ through
                      statistical validation, audit logging, and monitoring
                      dashboards.
                    </li>
                  </ul>

                  <div className="tag-row">
                    <span>Python</span>
                    <span>Pandas</span>
                    <span>NumPy</span>
                    <span>ETL</span>
                    <span>Data Validation</span>
                  </div>
                </div>
              </article>

              <article className="timeline-item">
                <div className="timeline-date">JAN 2026 — PRESENT</div>
                <div className="timeline-marker" />

                <div className="timeline-content">
                  <h3>Graduate Teaching Assistant · AI20001</h3>
                  <p className="company">
                    IIT Kharagpur <span>· Essentials of Machine Learning</span>
                  </p>

                  <p className="body-copy">
                    Mentoring 200+ students through hands-on sessions on
                    implementing and debugging machine-learning models
                    in Python.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section wrap" id="projects">
          <SectionHead
            number="03"
            eyebrow="SELECTED BUILDS"
            title="Projects with a purpose."
          />

          <div className="projects-intro">
            <p className="body-copy">
              A selection of experiments and engineering projects across
              language models, agentic AI, graph learning, and NLP.
            </p>

            <a
              href="https://github.com/AkashBadhautiya"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              More on GitHub <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="project-grid">
            {projects.map((p, i) => {
              const Icon = p.icon;

              return (
                <motion.article
                  className="project-card"
                  key={p.n}
                  variants={reveal}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <div className="project-top">
                    <span>{p.n}</span>
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <p className="eyebrow">{p.type}</p>
                  <h3>{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>

                  <div className="tag-row">
                    {p.tags.map(t => <span key={t}>{t}</span>)}
                  </div>

                  <div className="project-bottom">
                    <strong>{p.metric}</strong>

                    <a
                      href={'https://github.com/AkashBadhautiya/' + p.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={'View ' + p.title + ' on GitHub'}
                    >
                      <Code2 size={17} />
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* SKILLS */}
        <section className="section section-alt" id="skills">
          <div className="wrap">
            <SectionHead
              number="04"
              eyebrow="MY TOOLKIT"
              title="Tools are means, not the mission."
            />

            <div className="skills-layout">
              <p className="big-copy">
                A practical toolkit for <span>turning data into decisions.</span>
              </p>

              <div className="skills-cloud">
                {skills.map(s => <span key={s}>{s}</span>)}
              </div>
            </div>
          </div>
        </section>

        {/* RESEARCH */}
        <section className="section wrap" id="research">
          <SectionHead
            number="05"
            eyebrow="RESEARCH & PUBLICATION"
            title="A foundation in inquiry."
          />

          <div className="research-card">
            <div className="research-icon">
              <GraduationCap size={30} />
            </div>

            <div>
              <span className="eyebrow">IJRASET · 2024</span>

              <h3>
                HealthNet: IoT-based Healthcare Monitoring and Management System
              </h3>

              <p className="body-copy">
                Badhautiya, A., Hasan, A., Pandey, A. · International Journal
                for Research in Applied Science & Engineering Technology
                (IJRASET), 2024.
              </p>
            </div>

            <span className="research-type">PUBLICATION</span>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="wrap contact-wrap">
            <span className="eyebrow">06 / WHAT'S NEXT?</span>

            <h2>
              Have a problem<br />
              worth <span>solving?</span>
            </h2>

            <p>
              I'm always interested in thoughtful conversations, interesting
              engineering challenges, and opportunities to build useful AI.
            </p>

            <a className="btn primary" href="mailto:badhautiyaakash48@gmail.com">
              Start a conversation <ArrowUpRight size={16} />
            </a>

            <div className="contact-links">
              <a href="mailto:badhautiyaakash48@gmail.com">
                <Mail size={16} /> Email
              </a>

              <a
                href="https://linkedin.com/in/badhautiyaakash"
                target="_blank"
                rel="noreferrer"
              >
                <BriefcaseBusiness size={16} /> LinkedIn
              </a>

              <a
                href="https://github.com/AkashBadhautiya"
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={16} /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <a className="brand" href="#home">AB<span>.</span></a>
        <span>DESIGNED & BUILT WITH CURIOSITY</span>
        <span>© {new Date().getFullYear()} AKASH BADHAUTIYA</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
