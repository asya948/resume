const projects = [
    {
        title: "Resume Website",
        description:
            "Personal developer resume website built with React and TypeScript. Modern responsive design with reusable components.",
        technologies:
            "React, TypeScript, Bootstrap",
        github:
            "https://github.com/asya948",
    },

    {
        title: "Full Stack Application",
        description:
            "Full stack application with frontend, backend API and database integration.",
        technologies:
            "React, Node.js, Express.js, MySQL",
        github:
            "https://github.com/asya948",
    },
];


function Projects() {
    return (
        <section className="mb-5">

            <h2 className="mb-4">
                Projects
            </h2>

            <div className="row">

                {projects.map((project) => (
                    <div
                        className="col-md-6 mb-4"
                        key={project.title}
                    >

                        <div className="card h-100 shadow-sm">

                            <div className="card-body">

                                <h4 className="card-title">
                                    {project.title}
                                </h4>


                                <p>
                                    {project.description}
                                </p>


                                <p className="text-secondary">
                                    {project.technologies}
                                </p>


                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-dark"
                                >
                                    GitHub
                                </a>


                            </div>

                        </div>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default Projects;