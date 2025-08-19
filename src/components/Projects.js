import React, { useEffect, useState } from "react";

const Projects = () => {
    const [repos, setRepos] = useState([]);

    useEffect(() => {
        // 🔹 Tora GitHub username replace kariba
        fetch("https://api.github.com/users/HareshSahu/repos")
            .then((res) => res.json())
            .then((data) => {
                // Stars > 0 thiba repo filter kariba
                const filtered = data.filter(
                    (repo) => !repo.fork && repo.stargazers_count >= 0
                );
                setRepos(filtered);
            })
            .catch((err) => console.error(err));
    }, []);

    return (
        <section id="projects" className="py-5 bg-light">
            <div className="container">
                <h2 className="text-center mb-4">🚀 My GitHub Projects</h2>
                <div className="row">
                    {repos.length > 0 ? (
                        repos.map((repo) => (
                            <div
                                key={repo.id}
                                className="col-md-4 mb-4"
                                data-aos="fade-up"
                                data-aos-delay="200"
                            >
                                <div className="card shadow h-100">
                                    <div className="card-body">
                                        <h5 className="card-title">{repo.name}</h5>
                                        <p className="card-text">
                                            {repo.description
                                                ? repo.description
                                                : "No description available"}
                                        </p>
                                        <a
                                            href={repo.html_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn btn-primary"
                                        >
                                            View on GitHub
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center">Loading projects...</p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Projects;
