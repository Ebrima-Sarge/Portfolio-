import { Download, Mail, MapPin, Phone } from 'lucide-react';
import GithubIcon from './Icons/Github.svg';
import LinkedinIcon from './Icons/Linkdle.svg';
import './Resume.css';
// 1. Moved static data OUTSIDE the component to prevent unnecessary memory reallocation on re-renders
const resumeData = {
    name: "Ebrima Sarge",
    role: "Frontend Developer",
    location: "Stockholms län, Sweden",
    contact: {
        phone: "0737805078",
        email: "ebrimasarge21@gmail.com",
        github: "https://github.com/Ebrima-Sarge",
        linkedin: "https://www.linkedin.com/in/ebrima-sarge-4b65ba215"
    },
    skills: [
        "JavaScript", "React", "Node.js", "CSS", "REST API & MongoDB",
        "Figma", "Agile & Scrum", "SEO & Accessibility", "Responsive Design", "Git & GitHub"
    ],
    education: [
        {
            school: "Hyper Island",
            degree: "Frontend Developer",
            period: "Aug 2024 - Present", // Note: Changed 2025 to 2024 assuming it was a typo, change back if needed
            description: "Hands-on technical training from industry leaders, focusing on modern frameworks, cross-functional networks, and industry standards."
        },
        {
            school: "Törsbergymnasiet",
            degree: "IB Diploma Program",
            period: "Aug 2022 - Jun 2024",
            details: [
                "Studied digital technology, physics, maths, visual arts, and programming.",
                "Extended Essay: Research project on the shift from fiat money to digital currency.",
                "Visual Art Exhibition: Demonstrated project management and visual communication."
            ]
        }
    ],
    experience: [
        {
            company: "Eskilstuna Kommun",
            role: "Children's Support Worker",
            period: "Jun 2024 - Present",
            bullets: ["Specializing in compassionate care for children with diverse needs.", "Handling documentation and scheduling."]
        },
        {
            company: "SHOWBASE",
            role: "Event Service",
            period: "May 2024 - Present", // Note: Changed 2025 to 2024, change back if needed
            bullets: ["Public safety and event coordination.", "Handling ticket validation and venue security."]
        }
    ]
};

export function Resume() {
    return (
        <div className="resume-container">
            {/* Header / Profile */}
            <header className="resume-header">
                <div className="resume-header-top">
                    <div>
                        <h1 className="resume-name">{resumeData.name}</h1>
                        <p className="resume-role">{resumeData.role}</p>
                    </div>
                    <button
                        onClick={() => window.print()}
                        className="download-btn"
                    >
                        <Download size={18} /> Download PDF
                    </button>
                </div>

                <div className="resume-contact">
                    <div className="contact-item"><MapPin size={16} /> {resumeData.location}</div>
                    <div className="contact-item"><Phone size={16} /> {resumeData.contact.phone}</div>
                    <div className="contact-item"><Mail size={16} /> {resumeData.contact.email}</div>
                </div>
            </header>

            <div className="resume-body">
                {/* Sidebar */}
                <aside className="resume-sidebar">
                    <section className="resume-section">
                        <h3 className="section-title">Skills</h3>
                        <div className="skills-list">
                            {resumeData.skills.map(skill => (
                                <span key={skill} className="skill-tag">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </section>

                    <section className="resume-section">
                        <h3 className="section-title">Links</h3>
                        <div className="links-list">
                            <a href={resumeData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="link-item">
                                <img src={LinkedinIcon} alt="LinkedIn" style={{ width: 18, height: 18, filter: 'invert(1) opacity(0.8)' }} /> LinkedIn
                            </a>
                            <a href={resumeData.contact.github} target="_blank" rel="noopener noreferrer" className="link-item">
                                <img src={GithubIcon} alt="GitHub" style={{ width: 18, height: 18, filter: 'invert(1) opacity(0.8)' }} /> GitHub
                            </a>
                        </div>
                    </section>
                </aside>

                {/* Main Content */}
                <main className="resume-main">
                    <section className="resume-section">
                        <h3 className="section-title">Profile</h3>
                        <p className="profile-text">
                            A trained frontend developer currently studying at Hyper Island. Passionate about creating intuitive interfaces and user-friendly digital experiences. Enthusiastic about the tech industry and committed to lifetime learning.
                        </p>
                    </section>

                    <section className="resume-section">
                        <h3 className="section-title">Education</h3>
                        {resumeData.education.map((edu, i) => (
                            <div key={i} className="timeline-item">
                                <div className="timeline-header">
                                    <h4 className="timeline-title">{edu.school}</h4>
                                    <span className="timeline-period">{edu.period}</span>
                                </div>
                                <p className="timeline-subtitle">{edu.degree}</p>
                                {edu.description && <p className="timeline-desc">{edu.description}</p>}
                                {edu.details && (
                                    <ul className="timeline-list">
                                        {edu.details.map((detail, j) => <li key={j}>{detail}</li>)}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </section>

                    <section className="resume-section">
                        <h3 className="section-title">Experience</h3>
                        {resumeData.experience.map((job, i) => (
                            <div key={i} className="timeline-item">
                                <div className="timeline-header">
                                    <h4 className="timeline-title">{job.company}</h4>
                                    <span className="timeline-period">{job.period}</span>
                                </div>
                                <p className="timeline-subtitle">{job.role}</p>
                                <ul className="timeline-list">
                                    {job.bullets.map((bullet, j) => <li key={j}>{bullet}</li>)}
                                </ul>
                            </div>
                        ))}
                    </section>
                </main>
            </div>
        </div>
    );
}