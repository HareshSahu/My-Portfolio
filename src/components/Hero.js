import React from "react";
import profilePic from "../assets/haresh.jpg";

const Hero = () => {
    return (
        <section id="home" className="hero-section text-center">
            <img
                src={profilePic}
                alt="Haresh Sahu"
                className="profile-pic"
            />
            <h1>Hello, I'm Haresh Sahu</h1>
            <p>Frontend Developer | HTML | CSS | Bootstrap | JavaScript | React.js | API Integration</p>
        </section>
    );
};

export default Hero;
