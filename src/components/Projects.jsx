function Projects() {
  return (
    <section id="projects" className="container py-5">
      <h2 className="fw-bold mb-4">Projects</h2>

      <div className="card shadow-sm p-4 border-0">
        <h4>EduSec Labs</h4>
        <p className="text-muted">
          Frontend Developer (Collaborative Project) | Aug 2025 – Mar 2026
        </p>

        <p>
          EduSec Labs is a cybersecurity learning platform designed to provide hands-on
          experience with ethical hacking and vulnerability testing.
        </p>

        <ul>
          <li>Developed responsive and user-friendly interfaces using React and Vite</li>
          <li>Integrated frontend components with backend APIs using Axios</li>
          <li>Worked collaboratively using Git and GitHub for version control</li>
        </ul>

        <p>
          <strong>Technologies:</strong> React, Vite, Bootstrap, xterm.js, Axios, Git, GitHub
        </p>

        <a
          href="https://github.com/Aryan7878/edusec-lab"
          target="_blank"
          className="btn btn-dark mt-2"
        >
          View GitHub Repository
        </a>
      </div>
    </section>
  )
}

export default Projects
