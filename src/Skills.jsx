import "./Skills.css";

const Skills = () => {

    const skills = [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Java",
        "SQL",
        "Git",
        "GitHub"
    ];

    return (
        <section className="skills">

            <h1>My Skills</h1>

            <div className="skills-container">

                {skills.map((skill, index) => (
                    <div className="skill-card" key={index}>
                        {skill}
                    </div>
                ))}

            </div>

        </section>
    );
};

export default Skills;