import React from "react";
import { Link } from "react-scroll";

const Navbar = ({ darkMode, setDarkMode }) => {
    return (
        <nav className={`navbar navbar-expand-lg fixed-top shadow ${darkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-light'}`}>
            <div className="container">
                <a className="navbar-brand" href="#home">Portfolio</a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link to="home" className="nav-link" smooth={true} duration={600} offset={-70}>Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="about" className="nav-link" smooth={true} duration={600} offset={-70}>About</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="projects" className="nav-link" smooth={true} duration={600} offset={-70}>Projects</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="contact" className="nav-link" smooth={true} duration={600} offset={-70}>Contact</Link>
                        </li>
                        <li className="nav-item ms-3">
                            <button
                                onClick={() => setDarkMode(!darkMode)}
                                className="btn btn-sm btn-outline-primary"
                            >
                                {darkMode ? '🌞 Light' : '🌙 Dark'}
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
