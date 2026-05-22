import myphoto from "./assets/myphoto.jpg";
import resume from "./assets/resume.pdf";
function App() {
  return (
    <div>

      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <section id="home">
        <h1>Hi, I'm Ganesh</h1>
        <img src={myphoto} alt="Ganesh" className="profile-img" />
        <p>Full Stack Web Developer</p>

<a href="#projects">
  <button>View Projects</button>
</a>
<a
  href="https://github.com/ganeshsatya098"
  target="_blank"
  rel="noreferrer"
>
  <button>GitHub</button>
</a>

<a
  href="https://linkedin.com/in/ganeshsatya098"
  target="_blank"
  rel="noreferrer"
>
  <button>LinkedIn</button>
</a>
      <a href={resume} download>
  <button>Download Resume</button>
</a>
      </section>

      <section id="about">
        <h1>About Me</h1>

        <p>
          I am interested in Full Stack Web Development
          and Electronics Projects.
        </p>
      </section>

      <section id="skills">
        <h1>Skills</h1>

        <div className="skills-container">

  <div className="skill-box">HTML</div>

  <div className="skill-box">CSS</div>

  <div className="skill-box">JavaScript</div>

  <div className="skill-box">React</div>

  <div className="skill-box">C Programming</div>

</div>
      </section>

      <section id="projects">
        <h1>Projects</h1>

        <div className="project-card">
          <h2>Smart Fan Project</h2>

          <p>
            Smart fan using motion and temperature
            sensors with automatic speed control.
          </p>
        </div>

        <div className="project-card">
          <h2>Smart Antenna Signal Processor</h2>

          <p>
            Signal processing simulation using
            C programming and data structures.
          </p>
        </div>
      </section>

      <section id="contact">
        <h1>Contact</h1>

        <p>Email: ganeshsatya098@gmail.com</p>
      </section>

      <footer>
        <p>© 2026 Ganesh Portfolio</p>
      </footer>

    </div>
  );
}

export default App;