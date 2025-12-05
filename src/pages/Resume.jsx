import { useEffect } from 'react';
import { FaEnvelope, FaPhone, FaGithub, FaLinkedinIn, FaInstagram, FaFacebookF } from 'react-icons/fa';
import profileImg from '../assets/profile.jpg';
import '../styles/resume.css';

const Resume = () => {
  useEffect(() => {
    document.body.classList.add('resume-page');
    return () => document.body.classList.remove('resume-page');
  }, []);

  return (
    <div className="resume-wrapper">
      <aside className="left-side">
        <img src={profileImg} alt="Profile" className="profile-pic" />
        <h1>Jie-ann D. Caligid</h1>
        <p className="role">Front-End Developer</p>
        
        <div className="contact-info">
          <div className="contact-item">
            <FaEnvelope />
            <a href="mailto:jieanncaligid@gmail.com">jieanncaligid@gmail.com</a>
          </div>
          <div className="contact-item">
            <FaPhone />
            <span>+63 945 361 0108</span>
          </div>
          <div className="contact-item location">
            <span>Cordova, Cebu 6017, Philippines</span>
          </div>
        </div>

        <div className="social-icons">
          <a href="https://github.com/Jieanncaligid-FE" target="_blank" rel="noreferrer" className="social-link github" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/yourusername" target="_blank" rel="noreferrer" className="social-link linkedin" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
          <a href="https://www.instagram.com/jieanncaligid" target="_blank" rel="noreferrer" className="social-link instagram" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://www.facebook.com/share/1GtqRAePAz/" target="_blank" rel="noreferrer" className="social-link facebook" aria-label="Facebook">
            <FaFacebookF />
          </a>
        </div>
      </aside>

      <div className="divider" />

      <main className="right-side">
        {/* Professional Summary */}
        <section id="summary" className="container summary">
          <h2>Professional Summary</h2>
          <p>
            Creative Front-End Developer with a passion for building intuitive, responsive web applications. 
            Experienced in developing user-friendly interfaces using modern web technologies. Strong foundation 
            in HTML, CSS, and JavaScript, with a keen eye for design and user experience. Actively engaged in 
            continuous learning through seminars and boot camps to stay current with industry best practices.
          </p>
        </section>

        {/* Skills */}
        <section id="skills" className="container skills">
          <h2>Technical Skills</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Front-End Technologies</h3>
              <ul>
                <li>HTML5 & Semantic Markup</li>
                <li>CSS3 & Responsive Design</li>
                <li>JavaScript (ES6+)</li>
                <li>React.js</li>
                <li>React Router</li>
              </ul>
            </div>
            <div className="skill-category">
              <h3>Tools & Frameworks</h3>
              <ul>
                <li>Vite</li>
                <li>Git & GitHub</li>
                <li>Figma</li>
                <li>Responsive Design</li>
                <li>UI/UX Design</li>
              </ul>
            </div>
            <div className="skill-category">
              <h3>Additional Skills</h3>
              <ul>
                <li>Web Performance Optimization</li>
                <li>Cross-Browser Compatibility</li>
                <li>Mobile-First Development</li>
                <li>Version Control</li>
                <li>Problem Solving</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Work Experience */}
        <section id="experience" className="container experience">
          <h2>Work Experience</h2>
          <div className="experience-item">
            <div className="experience-header">
              <h3>Work Immersion Trainee</h3>
              <span className="company">Cordova Multipurpose Cooperative</span>
              <span className="duration">2023 (10 Days)</span>
            </div>
            <ul>
              <li>Processed and encoded cooperative members&apos; data across multiple branches (Accounting, Business Enterprise, Main Branch)</li>
              <li>Performed receipt encoding and maintained organized account folder systems</li>
              <li>Developed attention to detail and data management skills in a professional environment</li>
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="container projects">
          <h2>Featured Projects</h2>
          <div className="project-item">
            <h3>E-Commerce Web Application</h3>
            <p>Full-featured e-commerce platform with product browsing, shopping cart, and checkout functionality. Built with modern web technologies for optimal user experience.</p>
            <a href="https://midtermappdevs.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link">View Project →</a>
          </div>
          
          <div className="project-item">
            <h3>Exquisite Chinese Hairpins &amp; Accessories</h3>
            <p>Elegant collection showcase website featuring traditional Chinese hairpins. Focus on beautiful UI design and smooth user interactions.</p>
            <a href="https://project-t6ox.vercel.app/" target="_blank" rel="noopener noreferrer" className="project-link">View Project →</a>
          </div>

          <div className="project-item">
            <h3>Portfolio Website</h3>
            <p>Responsive portfolio website built with React and Vite, featuring multiple sections including projects, resume, and artwork gallery with modern UI/UX.</p>
          </div>

          <div className="project-item">
            <h3>CPU Scheduling Algorithm Visualizer</h3>
            <p>Interactive web application demonstrating Round Robin CPU scheduling algorithm with Gantt chart visualization and performance metrics.</p>
          </div>

          <div className="project-item">
            <h3>Interactive Calculator</h3>
            <p>Functional calculator application built with React, featuring clean interface and smooth user interactions.</p>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="container education">
          <h2>Education</h2>
          <div className="education-item">
            <h3>Bachelor of Science in Information Technology (BSIT)</h3>
            <p className="institution">Cordova Public College</p>
            <p className="period">Present</p>
          </div>
          
          <div className="education-item">
            <h3>High School Diploma</h3>
            <p className="institution">Cordova National High School</p>
            <p className="period">Graduated 2023</p>
          </div>
        </section>

        {/* Additional Information */}
        <section id="additional" className="container additional">
          <h2>Additional Information</h2>
          <ul>
            <li>Attended multiple coding seminars and boot camps</li>
            <li>Active participation in continuous learning and skill development</li>
            <li>Creative background in digital art and design</li>
            <li>Strong problem-solving and analytical thinking skills</li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default Resume;


