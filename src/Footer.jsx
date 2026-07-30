import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer">

            <h2>Mani</h2>

            <p>Full Stack Developer | React Developer</p>

            <div className="footer-links">
                <a href="#">Home</a>
                <a href="#">About</a>
                <a href="#">Projects</a>
                <a href="#">Skills</a>
                <a href="#">Contact</a>
            </div>

            <p className="copyright">
                © 2026 Mani. All Rights Reserved.
            </p>

        </footer>
    );
};

export default Footer;