function Hero() {
  return (
    <section
      className="d-flex align-items-center justify-content-center text-center"
      style={{ height: '100vh', backgroundColor: '#f8f9fa' }}
    >
      <div className="container">
        <h1 className="fw-bold">Hi, I’m Palak Bhardwaj</h1>
        <h4 className="text-muted mt-3">
          Frontend Developer | B.Tech Computer Science Student
        </h4>
        <p className="mt-4">
          I build responsive and user-friendly web interfaces using React and modern web technologies to improve usability and learning experience.
        </p>

        <div className="mt-4">
          <a href="#projects" className="btn btn-dark me-3 px-4">
  View Projects
</a>

<a
  href="/Palak_Bhardwaj_Resume.pdf"
  className="btn btn-outline-dark px-4"
  target="_blank"
>
  Download Resume
</a>

        </div>
      </div>
    </section>
  )
}

export default Hero
