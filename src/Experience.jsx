// src/components/Experience.jsx
import React from "react";
import { Briefcase, Calendar, MapPin, Sparkles, ChevronRight, Building2 } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "Thundertribes (Lashvae)",
    period: "May 2026 – Oct 2026",
    type: "Onsite · Bengaluru",
    location: "Bengaluru",
    highlight: true,
    skills: ["Python", "FastAPI", "asyncio", "Redis", "React", "Next.js", "JavaScript", "GDPR/DPDP"],
    points: [
      "Built an AI-powered reporting feature end to end: asynchronous job processing (Python, FastAPI, asyncio) with a status-polling API used by a React/Next.js frontend; fixed LLM token-budget exhaustion to cut wasted API usage.",
      "Designed a Redis-backed email notification pipeline (queue + background worker) with custom HTML templates and email verification for tenant onboarding.",
      "Built automated customer-lead alerts from live chat data; fixed cooldown and deduplication logic causing missed and duplicate alerts.",
      "Worked on the JavaScript chat widget (consent handling, bug fixes) and strengthened security with Redis-based authentication and port binding.",
      "Implemented GDPR/DPDP features: breach-detection alerts, audit logging, consent withdrawal and erasure, and token encryption."
    ]
  },
  {
    role: "Software Developer Intern",
    company: "Navhim Healthcare Tech",
    period: "Nov 2025 – Jan 2026",
    type: "",
    location: "",
    skills: ["MongoDB", "Express", "React", "Node.js", "REST APIs", "RBAC"],
    points: [
      "Built MERN REST APIs and UI features for patient and appointment management.",
      "Performed API testing and implemented role-based access control (RBAC) in the backend."
    ]
  },
  {
    role: "Python Full Stack Developer Intern",
    company: "Disha Computer Institute",
    period: "2024",
    type: "Indore",
    location: "Indore",
    skills: ["Python", "Flask", "React", "Tailwind CSS"],
    points: [
      "Tech stack: Python, Flask, React, Tailwind CSS."
    ]
  }
];


export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-content">
        <h2 className="section-title">Work Experience</h2>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className={`experience-item ${exp.highlight ? 'featured-exp' : ''}`}>
              <div className="exp-badge-column">
                <span className="exp-dot"></span>
              </div>
              <div className="exp-content-box">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="exp-company mono">
                      <Building2 size={15} />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                  <div className="exp-meta-badge">
                    <span className="exp-period"><Calendar size={13} /> {exp.period}</span>
                    {exp.type && <span className="exp-type"><MapPin size={13} /> {exp.type}</span>}
                  </div>
                </div>

                <ul className="exp-points">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx}>
                      <ChevronRight size={16} className="point-icon" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {exp.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="exp-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
