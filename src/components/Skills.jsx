function Skills() {
  return (
    <section className="container py-5">
      <h2 className="fw-bold mb-4">Skills</h2>

      <div className="row">
        {/* Technical Skills */}
        <div className="col-md-6 mb-4">
          <h5>Technical Skills</h5>
          <ul>
            <li>C, Python, Java</li>
            <li>HTML5, CSS3, JavaScript</li>
            <li>React.js, Vite</li>
            <li>Bootstrap, Figma (Basic)</li>
            <li>Axios, REST APIs</li>
            <li>Git, GitHub, SEO Fundamentals</li>
          </ul>
        </div>

        {/* Professional Skills */}
        <div className="col-md-6 mb-4">
          <h5>Professional Skills</h5>
          <ul>
            <li>Effective Communication</li>
            <li>Problem Solving</li>
            <li>Team Collaboration</li>
            <li>Time Management</li>
            <li>Adaptability & Learning Ability</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Skills
