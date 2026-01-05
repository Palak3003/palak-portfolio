function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark fixed-top">
      <div className="container d-flex justify-content-between align-items-center">

        <span className="navbar-brand">Palak Bhardwaj</span>

        <div>
          <a href="#about" className="text-light me-3 nav-hover">
            About
          </a>
          <a href="#projects" className="text-light me-3 nav-hover">
            Projects
          </a>
          <a href="#contact" className="text-light nav-hover">
            Contact
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
