import "./Navbar.css";

const Navbar = () => {
    return (
        <nav className="navbar">

            <h1 className="logo">Manirathna Amballa</h1>

            <div className="nav-links">
                <a href="#about">About</a>
                <a href="#education">Education</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
            </div>

        </nav>
    );
};

export default Navbar;