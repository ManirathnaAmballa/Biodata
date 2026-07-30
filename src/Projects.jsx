import "./Projects.css";

const Projects = () => {

    const projects = [
        {
            Title: "Art-Werse",
            Description: "An online shopping website with products, cart and checkout functionality.",
            Tech: "HTML, CSS, JavaScript"
        },
        {
            Title: "Weather App",
            Description: "Weather application that displays real-time weather data.",
            Tech: "JavaScript, API"
        },
        {
            Title: "Expense Tracker",
            Description: "Application to track daily expenses and manage money.",
            Tech: "React, JavaScript"
        }
    ];

    return (
        <section className="projects">
            <h1>My Projects</h1>

            <div className="project-container">
                {projects.map((project, index) => (
                    <div className="project-card" key={index}>
                        <h2>{project.Title}</h2>
                        <p>{project.Description}</p>
                        <h4>{project.Tech}</h4>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Projects;