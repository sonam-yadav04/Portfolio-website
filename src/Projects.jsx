import React, { useState } from 'react';
import { Github, ExternalLink, Sparkles, X, Eye } from 'lucide-react';

const projects = [
  {
    id: 'talent-market-scout',
    name: 'Talent Market Scout',
    categories: ['agents'],
    badge: 'LangGraph · Agent',
    tech: 'Python, LangGraph, LangChain, FastAPI, Groq, Adzuna API',
    description:
      'Human-in-the-loop AI agent that turns a hiring request into an evidence-backed talent market brief with salary, skill, and demand insights.',
    details:
      'Pauses with LangGraph interrupt() to clarify ambiguous requests, searches and deduplicates Adzuna job postings with automatic query broadening, and computes salary and skill stats in Python.',
    github: 'https://github.com/sonam-yadav04/talent-market-scout',
    highlight: true
  },
  {
    id: 'talkdoc',
    name: 'TalkDoc',
    categories: ['rag', 'fullstack'],
    badge: 'RAG · Full Stack',
    tech: 'LangChain.js, RAG, React, Express, MongoDB, Groq, Docker',
    description:
      'MERN RAG app for chatting with uploaded PDFs using grounded answers and clickable page-number citations.',
    details:
      'Masks PII before indexing, defends against prompt injection, manages token-hashed workspaces with MongoDB or memory storage, and runs with Docker Compose.',
    github: 'https://github.com/sonam-yadav04/TalkDoc',
    highlight: true
  },
  {
    id: 'ai-job-tracker',
    name: 'AI Job Tracker',
    categories: ['agents'],
    badge: 'Tool Calling · Streamlit',
    tech: 'Python, Streamlit, Groq, httpx, BeautifulSoup, pytest',
    description:
      'Scrapes job posting links, extracts company, role, salary, and requirements as JSON, and tracks applications through a Groq tool-calling assistant.',
    details:
      'Lets users review extracted job details before saving, checks for duplicate postings, and answers natural-language questions about tracked jobs.',
    github: 'https://github.com/sonam-yadav04/ai_job_tracker_agent',
    highlight: true
  },
  {
    id: 'lashvae-dashboard',
    name: 'Lashvae Admin Dashboard',
    categories: ['fullstack'],
    badge: 'Internship Work',
    tech: 'Python, FastAPI, asyncio, Redis, React, Next.js',
    description:
      'Multi-tenant AI SaaS backend and dashboard features including async AI reporting, onboarding email queues, and live-chat lead alerts.',
    details:
      'Built status-polling AI report pipelines, Redis-backed alert cooldowns and deduplication, chat widget consent handling, and GDPR/DPDP compliance workflows.',
    live: 'https://lashvae.com/',
    liveLabel: 'Live Site',
    highlight: true
  },
  {
    id: 'sweety-blood-glucose-tracker',
    name: 'Sweety – Blood Glucose Tracker',
    categories: ['fullstack'],
    badge: 'Full Stack · Health Tech',
    tech: 'React, Node.js, Express, PostgreSQL, Redis, Docker',
    description:
      'Full-stack blood glucose tracker for logging daily meal-slot readings, enforcing clinical range rules, and viewing daily and monthly trend charts.',
    details:
      'Uses PostgreSQL transactions with row-level locking, JWT authentication, Redis-cached daily/monthly reports with per-user invalidation, and Recharts visualizations in Docker Compose.',
    github: 'https://github.com/sonam-yadav04/sweety-blood-glucose-tracker',
    highlight: false
  }
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projects.filter(
    (p) => activeTab === 'all' || p.categories.includes(activeTab)
  );

  return (
    <section id="projects" className="section">
      <div className="section-content">
        <p className="section-eyebrow mono"><Sparkles size={14} />Projects</p>
        <h2 className="section-title">Featured Projects</h2>

        <div className="project-tabs">
          <button
            className={`project-tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Projects ({projects.length})
          </button>
          <button
            className={`project-tab ${activeTab === 'agents' ? 'active' : ''}`}
            onClick={() => setActiveTab('agents')}
          >
            AI Agents &amp; Tool Calling
          </button>
          <button
            className={`project-tab ${activeTab === 'rag' ? 'active' : ''}`}
            onClick={() => setActiveTab('rag')}
          >
            RAG &amp; Document AI
          </button>
          <button
            className={`project-tab ${activeTab === 'fullstack' ? 'active' : ''}`}
            onClick={() => setActiveTab('fullstack')}
          >
            Full Stack &amp; SaaS
          </button>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className={`project-card ${project.highlight ? 'highlight' : ''}`}>
              <div className="project-card-header">
                <span className="project-badge mono">{project.badge}</span>
              </div>

              <h3>{project.name}</h3>
              <p className="project-tech mono">{project.tech}</p>
              <p className="project-description">{project.description}</p>

              <div className="project-card-footer">
                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                      <Github size={17} />
                      <span>Code</span>
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link live">
                      <ExternalLink size={16} />
                      <span>{project.liveLabel || 'Live Demo'}</span>
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="project-detail-btn"
                  title="View Details"
                >
                  <Eye size={15} /> Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Project Details Modal */}
        {selectedProject && (
          <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
            <div className="modal-content project-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div className="modal-title">
                  <span className="project-badge mono">{selectedProject.badge}</span>
                  <h3>{selectedProject.name}</h3>
                </div>
                <button className="modal-close" onClick={() => setSelectedProject(null)}>
                  <X size={20} />
                </button>
              </div>
              <div className="modal-body">
                <div className="modal-section">
                  <h4>Tech Stack</h4>
                  <p className="project-tech mono">{selectedProject.tech}</p>
                </div>
                <div className="modal-section">
                  <h4>Overview</h4>
                  <p>{selectedProject.description}</p>
                </div>
                <div className="modal-section">
                  <h4>Details</h4>
                  <p>{selectedProject.details}</p>
                </div>
                <div className="modal-actions">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-solid btn-sm"
                    >
                      <Github size={16} /> View GitHub Repository
                    </a>
                  )}
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary btn-sm"
                    >
                      <ExternalLink size={16} /> {selectedProject.liveLabel || 'Launch Live Demo'}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
