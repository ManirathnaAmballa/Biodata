import "./Education.css";

const Education = () => {
    return (
        <section className="education" id="education">

            <h1>Education</h1>

            <div className="education-container">

                <div className="education-card">
                    <h2>Bachelor of Technology (B.Tech)</h2>
                    <h3>Sumathi Reddy Institute of Technology for Women</h3>
                    <p><strong>Duration:</strong> 2022 – 2026</p>
                    <p><strong>CGPA:</strong> 8.6 / 10</p>
                </div>

                <div className="education-card">
                    <h2>Intermediate (MPC)</h2>
                    <h3>Trinity Junior College, Karimnagar</h3>
                    <p><strong>Duration:</strong> 2020 – 2022</p>
                    <p><strong>Percentage:</strong> 84%</p>
                </div>

                <div className="education-card">
                    <h2>Secondary School (SSC)</h2>
                    <h3>Gowtham Model School, Koryla</h3>
                    <p><strong>CGPA:</strong> 10 / 10</p>
                </div>

            </div>

        </section>
    );
};

export default Education;