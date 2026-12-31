// src/components/About.jsx
import React from 'react';
import {
  Bot,
  Cpu,
  Layout,
  ShieldCheck,
  FileText,
  Download,
  Sparkles
} from 'lucide-react';
import { RESUME_URL } from './App';

function About({ onOpenResume }) {
  return (
    <section id="about" className="section">
      <div className="section-content">
        <p className="section-eyebrow mono"><Sparkles size={14} />about-me</p>
        <h2 className="section-title">About Me</h2>

        <div className="about-grid">
          <div className="about-text-column">
            <p className="about-lead">
              <strong>Python &amp; Generative AI Developer</strong> with an <strong>M.Sc. in Computer Science</strong> (2025, CGPA 7.48) and internship experience building FastAPI backends, LLM integrations, and React/Next.js frontends.
            </p>

            <ul className="ats-highlights-list">
              <li><strong>Agentic AI &amp; LangGraph:</strong> Built human-in-the-loop LangGraph workflows (<em>Talent Market Scout</em>) and Groq tool-calling assistants (<em>AI Job Tracker</em>) with structured JSON outputs.</li>
              <li><strong>RAG &amp; Document Security:</strong> Engineered <em>TalkDoc</em> using LangChain.js, Groq, Express, and MongoDB with page-number citations, PII redaction, and prompt-injection defences.</li>
              <li><strong>Backend &amp; Async Systems:</strong> Delivered FastAPI (<code>asyncio</code>) AI reporting pipelines, Redis email/alert queues, and MERN/PostgreSQL REST APIs with JWT authentication and RBAC.</li>
              <li><strong>Frontend &amp; Compliance:</strong> Built React and Next.js interfaces, JavaScript chat widget consent handling, and GDPR/DPDP workflows (breach alerts, audit logging, consent erasure, token encryption).</li>
            </ul>

            <div className="about-resume-box">
              <div className="resume-box-content">
                <FileText size={24} className="resume-icon" />
                <div>
                  <h4>Sonam Yadav — Resume</h4>
                  <p>M.Sc. CS &middot; Python &amp; Generative AI Developer</p>
                </div>
              </div>
              <div className="resume-box-actions">
                <button onClick={onOpenResume} className="btn-outline btn-sm">
                  Preview
                </button>
                <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-solid btn-sm" download>
                  <Download size={14} /> Download PDF
                </a>
              </div>
            </div>
          </div>

          <div className="about-cards-column">
            <div className="domain-card">
              <div className="domain-icon-wrapper">
                <Bot size={24} />
              </div>
              <div>
                <h3>GenAI, LangGraph &amp; RAG</h3>
                <p>LangChain, LangGraph, RAG, tool calling, ChromaDB, Groq, DeepSeek, OpenAI &amp; Anthropic.</p>
              </div>
            </div>

            <div className="domain-card">
              <div className="domain-icon-wrapper">
                <Cpu size={24} />
              </div>
              <div>
                <h3>Backend &amp; APIs</h3>
                <p>Python, FastAPI, Flask, Node.js, Express, SQLAlchemy, asyncio, REST APIs, JWT Auth &amp; RBAC.</p>
              </div>
            </div>

            <div className="domain-card">
              <div className="domain-icon-wrapper">
                <Layout size={24} />
              </div>
              <div>
                <h3>Frontend Development</h3>
                <p>React, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS &amp; responsive design.</p>
              </div>
            </div>

            <div className="domain-card">
              <div className="domain-icon-wrapper">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3>Data, Infra &amp; Compliance</h3>
                <p>MongoDB, MySQL, PostgreSQL, Redis, Docker, pytest, GDPR/DPDP audit logging &amp; token encryption.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-callout">
          <div className="callout-header">
            <Sparkles size={20} className="callout-icon" />
            <h3>Open for Full-Time Roles</h3>
          </div>
          <p>
            Seeking <strong>Python / Generative AI Developer</strong> or <strong>Full Stack Developer</strong> roles — <strong>Onsite (Indore, Hyderabad, Bengaluru)</strong> or <strong>Remote (Anywhere in India)</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;

