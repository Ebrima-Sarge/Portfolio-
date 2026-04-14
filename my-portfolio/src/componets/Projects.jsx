import './Projects.css';
import Booknest from './Icons/BooknestProject.mp4';
import RideLap from './Icons/RideLap.mp4';

const projectsData = [
    {
        id: 1,
        title: "Booknest",
        description: "Booknest is a Book store application build on Team collaboration that allows users to search for books and save them to their personal library and chart also view new arrivals. It features a modern UI/UX, responsive dynamic layouts, and relys heavily on SSR.",
        tech: ["HTML, JavaScript, SCSS, Figma"],
        videoUrl: Booknest,
        liveLink: "#",
        githubLink: "#",
    },
    {
        id: 2,
        title: "RideLap",
        description: "RideLap is a personal project powered by a custom REST API designed to function like Uber. It manages rider data, including names, pickup locations, and drop-offs. The application allows users to add, update, and delete rider profiles, while also enabling drivers to update the time duration of their rides.",
        tech: ["HTML", "CSS", "JavaScript , React, Mongodb, Nodejs"],
        videoUrl: RideLap,
        liveLink: "#",
        githubLink: "#",
    },

];

export function Projects() {
    return (
        <main className="projects-container">



            <div className="projects-list">
                {projectsData.map((project, index) => {
                    const isEven = index % 2 !== 0; // alternates layout direction

                    return (
                        <div key={project.id} className={`project-row ${isEven ? 'row-reverse' : ''}`}>

                            {/* Video Placeholder (Matches Figma dark block) */}
                            <div className="project-media">
                                {project.videoUrl ? (
                                    <video src={project.videoUrl} autoPlay loop muted playsInline className="project-video"></video>
                                ) : (
                                    <div className="video-placeholder-text">
                                        [ Upload Video Here ]
                                    </div>
                                )}
                            </div>

                            {/* Text / Information side */}
                            <div className="project-info">
                                <h2 className="project-title">{project.title}</h2>
                                <p className="project-description">{project.description}</p>

                                <div className="project-tech">
                                    {project.tech.map(techItem => (
                                        <span key={techItem} className="tech-tag">{techItem}</span>
                                    ))}
                                </div>

                                <div className="project-links">
                                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                        View Live
                                    </a>
                                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                                        Source Code
                                    </a>
                                </div>
                            </div>

                        </div>
                    );
                })}
            </div>
        </main>
    );
}
