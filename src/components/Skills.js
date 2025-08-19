import React from "react";
import { Container, ProgressBar } from "react-bootstrap";

const Skills = () => {
    const skills = [
        { name: "HTML", value: 95 },
        { name: "CSS", value: 90 },
        { name: "JavaScript (ES6+)", value: 85 },
        { name: "React.js", value: 80 },
        { name: "Bootstrap", value: 85 },
        { name: "Java (Spring Boot)", value: 75 },
        { name: "Git & GitHub", value: 80 },
    ];

    return (
        <section id="skills" className="py-5" data-aos="fade-up">
            <Container>
                <h2 className="text-center mb-4">My Skills</h2>
                {skills.map((skill, index) => (
                    <div key={index} className="mb-3">
                        <h6>{skill.name}</h6>
                        <ProgressBar
                            now={skill.value}
                            label={`${skill.value}%`}
                            animated
                            striped
                        />
                    </div>
                ))}
            </Container>
        </section>
    );
};

export default Skills;
