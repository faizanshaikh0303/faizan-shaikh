import React, { useRef, useEffect, useState } from "react";
import { Container, Navbar, Nav, Button, Card ,Row, Col, Tabs, Tab, Image} from "react-bootstrap";
import './App.css';
import myGIF from "./coding.gif";
import { FaEnvelope, FaLinkedin, FaPhoneAlt } from "react-icons/fa";
// Languages & Frameworks

import { 
  SiPython,
  SiC,
  SiJavascript, 
  SiGraphql, 
  SiMongodb, 
  SiReact, 
  SiHtml5,
  SiSpring,
  SiMysql
} from "react-icons/si";

// Cloud & DevOps
import { 
  SiJenkins, 
  SiGitlab, 
  SiGithub
} from "react-icons/si";
import { FaJava, FaAws} from 'react-icons/fa';
// Testing & Security
import { 
  SiSonarqube, 
  SiCucumber, 
  SiApachenetbeanside // fallback if no direct "REST API Testing"
} from "react-icons/si";


function AnimatedText({ text, delay = 0.1 }) {
  const ref = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // animate once
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <h1 ref={ref} className="typing">
      {text.split("").map((char, index) => (
        <span
          key={index}
          style={{
            transitionDelay: `${index * delay}s`,
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          {char}
        </span>
      ))}
    </h1>
  );
}

function App() {

  const skills = [
    {
      title: "Programming Languages",
      // color: "linear-gradient(90deg, #00c6ff, #0072ff)",
      items: [
        { icon: <FaJava />, name: "Java" },
        { icon: <SiPython />, name: "Python" },
        { icon: <SiC />, name: "C" },
        { icon: <SiJavascript />, name: "JavaScript" },
        { icon: <SiMysql />, name: "SQL" },
      ],
    },
    {
      title: "Web Development",
      // color: "linear-gradient(90deg, #ff00cc, #333399)",
      items: [
        { icon: <SiReact />, name: "React" },       
        { icon: <SiHtml5 />, name: "HTML5/CSS" },
        { icon: <SiSpring />, name: "Spring Boot" },
        { icon: <SiMongodb />, name: "MongoDB" },
        { icon: <SiGraphql />, name: "GraphQL" },
      ],
    },
    {
      title: "Cloud and Devops",
      // color: "linear-gradient(90deg, #ff9966, #ff5e62)",
      items: [
        { icon: <FaAws />, name: "AWS" },
        { icon: <SiGitlab />, name: "GitLab" },
        { icon: <SiGithub />, name: "GitHub" },
        
        { icon: <img
        src="data:image/svg+xml;base64,PHN2ZyByb2xlPSJpbWciIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU+SW5maW5pdHlGcmVlPC90aXRsZT48cGF0aCBkPSJNMTYuNDMyMyA2LjMyNjJhNS4yOTI0IDUuMjkyNCAwIDAgMC0uNzYzOC4wNjExbDEuNTUxMS42ODE4em0uNTczNi4yNjQxLjg2ODYuNzQwOC45NzY1LS40NTM1Yy0uNTk3LS4yMDgxLTEuMjA5Ny0uMzAyNi0xLjg0NTEtLjI4NzNabS0xMi44ODM2LjEzNzVjLS45NzMuMjA4My0xLjg2OC42OTEtMi41OSAxLjQxMTFDLjgzMDQgOC44NDEuMzUzOCA5LjcwNy4xMzU4IDEwLjY1bC4wOTYxLS4wMDk4QTUuMjMzMSA1LjIzMzEgMCAwIDAgMCAxMi4xODQyYzAgLjI2ODguMDIwNC41MzQuMDYuNzk0N2wuMTg0NS0uMTIxOGMuMTc0IDEuMDc1My42NzcgMi4wNjU5IDEuNDYyNSAyLjg0OTcuNTcwOC41NzEzIDEuMjUwOS45OTMgMS45OTI4IDEuMjQ3OGwuMTUzNi0yLjYxMzVhMi42Mzg2IDIuNjM4NiAwIDAgMS0uNDMxOC0uMzQ5OGMtLjUzMDYtLjUyOS0uODIyOS0xLjIzMzctLjgyMjktMS45ODQgMC0uMzUwOC4wNjU1LS42OTI1LjE4OTQtMS4wMTE4bC0uMTMzLjA3NTVhMi44MzAzIDIuODMwMyAwIDAgMSAuNTI1NS0uODAyOWwtLjI0MDYtLjA1M2EyLjg2MzUgMi44NjM1IDAgMCAxIC4zMDUzLS4zNjQzYy4yNDQtLjI0NC41MzgzLS40MzY3Ljg2MTQtLjU3MmwuMDQ5LjQ5NTVhMi44MDA4IDIuODAwOCAwIDAgMSAuMzc4Ni0uMTc5IDIuODggMi44OCAwIDAgMSAxLjIzMzgtLjE4NTVsLjAwMDktLjAwMDZjLjQ4NzYuMDMyNS45NTQ1LjE4NjIgMS4zNDk0LjQzOTguMTU2Ny4xMDA2LjMwMi4yMTY5LjQzMjguMzQ4bDUuOTQwNyA1LjcwNmMuNzY4My43NzAyIDEuNzQ1MiAxLjI2NDggMi44MTE0IDEuNDM4M2wuMDk1Ny4yNzc4Yy4yNTA4LjAzNjMuNTA2Mi4wNTQ3Ljc2NDkuMDU0Ny43NjMgMCAxLjUwMDEtLjE2MzUgMi4xNzMtLjQ3MTdsLTIuMzUyLTEuOTgzMWMtLjQyMDMtLjAyNTctLjgyNTYtLjE0MTItMS4xODMtLjMzMzRsLS4xMTQyLS4zMjY2YTIuNTk5OCAyLjU5OTggMCAwIDEtLjQ5OTYtLjM4ODZjLTEuOTc5Ny0xLjkwMTgtMy45NjA0LTMuODAyNi01Ljk0LTUuNzA0NWE1LjEyNjUgNS4xMjY1IDAgMCAwLTEuNzY2OC0xLjE1MTVjLS4wMDQyLS4wMDE3LS4wMDg3LS4wMDMyLS4wMTI4LS4wMDVBNS4yNTkzIDUuMjU5MyAwIDAgMCA1LjU3NCA2Ljk1OWMtLjQ5NSAwLS45NzkzLjA3LTEuNDQyOC4yMDN6bTEyLjQ0MzcuMjY2NGMtMS4xNzE2LjEzMjctMi4yNTY5LjY1MzMtMy4xMDMyIDEuNTAxMS0uNDk3LjQ3NjgtLjk5MzUuOTU0MS0xLjQ5MDIgMS40MzEzbDEuNzQ1IDEuNjg1IDEuNDQxOC0xLjM4NjhjLjUzOC0uNTM1NyAxLjIzODItLjgzMzkgMS45NzQtLjg0MTkuMDIyMy0uMDAxMy4wNDQ0LjAwMDIuMDY2Ni4wMDAyLjczNTQuMDA5NSAxLjQyMzYuMjk5NCAxLjk0MTYuODIwMi41MzExLjUzMDMuODIzNyAxLjIzNDQuODIzNyAxLjk4MjZhMi43ODg0IDIuNzg4NCAwIDAgMS0uMjMwMyAxLjExMzVsLjIxNTQtLjAxMzZhMi43ODcxIDIuNzg3MSAwIDAgMS0uNjMxNy45NjY3Yy0uNTA3Ni41MDczLTEuMjI5Ni43OTgxLTEuOTgxLjc5ODEtLjA2NyAwLS4xMzM2LS4wMDMtLjItLjAwNzZsMi4zNjg3IDEuOTg3YTUuMjE1MyA1LjIxNTMgMCAwIDAgMS41MjYxLTEuMDYxOGMuODEzMi0uODEyOCAxLjMyNDYtMS44NDU3IDEuNDgwNC0yLjk2MzdsLS4xOTA1LjAxMWMuMDg5NS0uNTYwOC4wNzE2LS45ODIzLjA0NzctMS4yN2wtNC40NTk1LTQuMDQxLjAxNzgtLjAxNDMtLjAzMjEuMDA2NHptMi40MDExLjE5Ni0uNzk2Ni41MTMgNC40NjU5IDQuMTA0NGMtLjA4OTUtMS4yNTI4LS42MTk2LTIuNDE5My0xLjUxOC0zLjMxNzItLjYxMTctLjYxMi0xLjM0OC0xLjA1My0yLjE1MTMtMS4zMDAyWm0tMTUuMTM0NiAzLjEyYy4wMzAzLjIzMDYuMDc1NC40NTczLjEzNTIuNjc5OWwuNTQ4NC0uMTAzOHptMTkuMTQ3OCAxLjk2MDYuMTE1OC45ODkxYTguNDM5MiA4LjQzOTIgMCAwIDAgLjM5OS0uNzgzOHptLTEzLjk2NzMuNDk0NS0xLjQzMzMgMS4zNzgzYTIuODExMiAyLjgxMTIgMCAwIDEtMS40NzM2Ljc3NjYgMi45MSAyLjkxIDAgMCAxLS41MzcyLjA1MDRjLS41NjI0IDAtMS4xMTAyLS4xNjc2LTEuNTY0LS40Njk5bC0uMTYzOSAyLjYxNzZhNS4yMjQzIDUuMjI0MyAwIDAgMCAyLjQyNTMuMjQ3MmwuNTE0LS42MTE1IDIuNTc4Ny0uOTU3NiAxLjQwMS0xLjM0NDJaTTI0IDEzLjEyNmwtMS4wOTE2Ljg1Ny44NDM4LS4yODE2Yy4wOTczLS4xODcyLjE4LS4zNzk0LjI0NzgtLjU3NTR6bS03LjQ0NTggMS4wNTI1LjAwNDIuNTU4MS42ODktLjU2OTRhNS4zNDEzIDUuMzQxMyAwIDAgMC0uNjkzLjAxMTN6bS02LjQ4NyAxLjY5NDgtMi42MTkyLjk4MjUuNTY4NS4zOTljLjY5MTctLjI1OTQgMS4zMjctLjY2NTQgMS44NjYxLTEuMjA0NFpNNi44NDE1IDE2Ljk0M2wtLjU3NS42ODQ0YTUuMTg5IDUuMTg5IDAgMCAwIC42Nzk0LS4xMzYyeiIvPjwvc3ZnPg=="
        alt="cicd"
        width={30}
        height={30} />, name: "CI/CD" },
        { icon: <SiJenkins />, name: "Jenkins" },
      ],
    },
    {
      title: "Testing and Security",
      // color: "linear-gradient(90deg, #ff9966, #ff5e62)",
      items: [
        { icon: <SiApachenetbeanside />, name: "RESTApi" },
        { icon: <SiCucumber />, name: "Cucumber" },
        { icon: <FaJava/>, name: "Mockito" },
        { icon: <SiSonarqube />, name: "SonarQube" },
        { icon: <img
        src="data:image/svg+xml;base64,PHN2ZyByb2xlPSJpbWciIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU+VjwvdGl0bGU+PHBhdGggZD0iTTE1LjU4MyAyMy40OTY1Yy4wNjczLjE5MjQtLjA0MzUuMzQ4NC0uMjQ3Mi4zNDg0aC02LjI2MmMtLjQwNzUgMC0uODUwMi0uMzExMy0uOTg4MS0uNjk0N0wuMDQyNi43ODM3Qy0uMTA1LjM5MjUuMTQ5LjExNTIuNTI3Ni4xNTk5bDYuMzkzLjYxNThjLjQwNTYuMDM5MS44NDQxLjM4My45Nzg3Ljc2NzVsNy42ODM3IDIxLjk1MzN6TTIzLjQ3MzYuMTU5OWwtNi4zOTMuNjE1OWMtLjQwNTUuMDM5MS0uODQzNi4zODMyLS45Nzc1Ljc2NzhsLTMuODI3NSAxMC45ODk1IDMuNjc4NCAxMC41MDk4TDIzLjk1ODYuNzgzN2MuMTM3OC0uMzgzNC0uMDc5NS0uNjYzLS40ODUtLjYyMzh6Ii8+PC9zdmc+"
        alt="Veracode"
        width={30}
        height={30}
      />, name: "Veracode" },
      ],
    },
  ];

  const experiences = [
  {
    role: "Master's in Computer Science",
    company: "Kennesaw State University",
    duration: "Aug 2024 – Present (May 2026)",
    location: "Atlanta, GA",
    details: [
      "OSTW Award recipient for Academic Excellence (GPA: 4.0/4.0).",
      "Coursework: Artificial Intelligence, Machine Learning, Machine Vision, Information Retrieval, Cloud Computing, Natural Language Processing, Deep Learning."
    ]
  },
  {
    role: "Software Developer",
    company: "TCS - Delta Airlines",
    duration: "Nov 2021 – Aug 2024",
    location: "Atlanta, GA",
    details: [
      "Developed and maintained 10+ distributed Spring Boot/Quarkus microservices for Delta Airlines’ loyalty and revenue systems, improving processing speed by 15% and supporting transactions worth millions of USD.",
      "Migrated on-premise microservices to Cloud, wrote deployment pipeline code to automate testing and deployment, reducing deployment time by 40%.",
      "Automated REST API testing with Mockito, Cucumber & JUnit, cutting manual testing effort by 50% and raising release confidence.",
      "Integrated all deployment pipelines with Dynatrace & Sumologic for improved observability and analytics.",
      "Enforced secure coding practices through SonarQube and VeraCode scans, reducing vulnerabilities by 35% across codebases.",
      "Collaborated in Agile/Scrum ceremonies, contributing to 2-week sprint delivery cycles and consistent release success."
    ]
  },
  {
    role: "Undergraduate Research Assistant",
    company: "Stony Brook University - SUNY",
    duration: "Aug 2020 – Dec 2020",
    location: "Stony Brook, NY",
    details: [
      "Assisted in training, fine-tuning, and evaluating ML models.",
      "Random Forest, KNN, SVM."
    ]
  },
  {
    role: "Undergraduate Teaching Assistant",
    company: "Stony Brook University - SUNY",
    duration: "Jan 2020 – May 2020",
    location: "Stony Brook, NY",
    details: [
      "Mentored students with concepts including but not limited to Python, Graphs, Trees.",
      "Involved in grading assigments/exams and supervising weekly lab sessions."
    ]
  },
  {
    role: "Cloud Computing Intern",
    company: "Infrabeat Technology",
    duration: "Jul 2019 – Aug 2019",
    location: "Pune, India",
    details: [
      "Assisted in migrating clients from on-premise to AWS Cloud and configured IAM roles and CloudWatch monitoring, strengthening security compliance and improving reliability tracking.",
      "Achieved AWS Cloud Practitioner Certification during internship to strengthen cloud foundations."
    ]
  },
  {
    role: "Bachelor's in Computer Science, Applied Mathematics and Statistics",
    company: "Stony Brook University - SUNY",
    duration: "Aug 2017 – May 2021",
    location: "Stony Brook, NY",
    details: [
      "GPA: 3.59/4.0",
      "Coursework: Software Development, Web Development, Computer Networks, Database systems, Advanced Algorithms, Data Structures, Scripting Languages, Low level Programming."
    ]
  }
  ];

  const ExperienceSection = () => {
    return (
      <div className="experience-section" id="experience">
        <h2 className="skills-title"><AnimatedText text="Timeline" /></h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>{exp.role}</h3>
                <h4>{exp.company}</h4>
                <p className="timeline-duration">
                  {exp.duration} • {exp.location}
                </p>
                <ul>
                  {exp.details.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  
const projects = [
  {
    title: "Multi-Tier RAG Pipeline",
    description:
      "Engineered a hybrid dense–sparse retrieval system using BM25, FAISS, and MS-MARCO-MiniLM-L-6-v2 cross-encoder reranking",
    // image: "/images/traffic-signs.jpg",
    github: "https://github.com/faizanshaikh0303/Improving-Passage-Retrieval-in-Multi-turn-RAG"
  },
  {
    title: "Optimizing Sudoku Solver",
    description:
      "Implemented a Sudoku Solver that uses different hand-solving strategies to reduce solving time",
    // image: "/images/learning-recommender.jpg",
    github: "https://github.com/faizanshaikh0303/Optimizing-Sudoku-Solving"
  },
  // {
  //   title: "Passage Retrieval in Multi-Turn RAG",
  //   description:
  //     "Transfer learning with ResNet50 for early detection of diabetic retinopathy using fundus images, evaluated with ROC and confusion matrix.",
  //   image: "/images/retinopathy.jpg",
  //   github: "https://github.com/faizannshaikh/retinopathy-classifier"
  // },
  {
    title: "Virtual Piano with Hand Tracking",
    description:
      "Interactive piano app using OpenCV and MediaPipe to detect hand gestures via webcam and generate musical notes in real time.",
    // image: "/images/virtual-piano.jpg",
    github: "https://github.com/faizanshaikh0303/Piano"
  },
  // {
  //   title: "Exploring Daft",
  //   description:
  //     "Comparing Daft for data processing in large datasets with other traditional frameworks like pandas",
  //   image: "/images/virtual-piano.jpg",
  //   github: "https://github.com/faizanshaikh0303/ExploringDaft"
  // },
  // {
  //   title: "Inquisitive",
  //   description:
  //     "Interactive piano app using OpenCV and MediaPipe to detect hand gestures via webcam and generate musical notes in real time.",
  //   image: "/images/virtual-piano.jpg",
  //   github: "https://github.com/faizannshaikh/virtual-piano"
  // },
  {
    title: "Concept Map Generation",
    description:
      "Keyword Extraction and Concept Map generation from CS Textbook using TextRank, Rake, Yake and keyBERT",
    image: "/images/virtual-piano.jpg",
    github: "https://github.com/faizanshaikh0303/MLProject"
  }
  // {
  //   title: "Course Recommender",
  //   description:
  //     "Interactive piano app using OpenCV and MediaPipe to detect hand gestures via webcam and generate musical notes in real time.",
  //   image: "/images/virtual-piano.jpg",
  //   github: "https://github.com/faizannshaikh/virtual-piano"
  // }
];

const ProjectSection = () => {
  return (
    <div className="project-section" id="projects">
      <h2 className="skills-title"><AnimatedText text="Projects"/></h2>
      <div className="project-grid">
        {projects.map((project, index) => (
          <Card key={index} className="project-card">
            // <div className="project-img-container">
            //   <Card.Img variant="top" src={project.image} alt={project.title} />
            // </div>
            <Card.Body>
              <Card.Title>{project.title}</Card.Title>
              <Card.Text>{project.description}</Card.Text>
              <Button
                variant="outline-light"
                className="github-btn"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiGithub className="github-icon" /> View on GitHub
              </Button>
            </Card.Body>
          </Card>
        ))}
      </div>
    </div>
  );
};
  

const ContactSection = () => {
  return (
    <div className="about-section" id="contact">
      <Container>
      <Row className="about-row">
        <Col md={6} className="about-text">
          <h2><AnimatedText text="Contact Me"/></h2>
          <p className="desc">
            Let’s connect! Feel free to reach out via phone, email or LinkedIn
          </p>
        </Col>
        <Col md={6}>
          <div className="contact-cards">
            <div className="contact-card">
              <FaEnvelope className="contact-icon" />
              <h4>Email</h4>
              <a href="mailto:faizan.n.shaikh404@gmail.com">
                faizan.n.shaikh404@gmail.com
              </a>
            </div>

            <div className="contact-card">
              <FaLinkedin className="contact-icon" />
              <h4>LinkedIn</h4>
              <a
                href="https://www.linkedin.com/in/faizanshaikh0303/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn - Faizan Shaikh
              </a>
            </div>

            <div className="contact-card">
              <FaPhoneAlt className="contact-icon" />
              <h4>Phone</h4>
              <a href="tel:+16317825782">+1 (631) 782-5782</a>
            </div>
          </div>
        </Col>
      </Row>
      </Container>
      
      

      
    </div>
  );
};


  return (
    <div className="animated-bg">
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <div>
            <Navbar.Brand className="home" href="#about">FAIZAN SHAIKH</Navbar.Brand>
          </div>
          
          <Nav className="tabs" defaultActiveKey="#about">
            <Nav.Link href="#about" className="tab">About</Nav.Link>
            <Nav.Link href="#experience" className="tab">Experience</Nav.Link>
            <Nav.Link href="#projects" className="tab">Projects</Nav.Link>
            <Nav.Link href="#contact" className="tab">Contact</Nav.Link>
          </Nav>

          <div className="resume">
            <Button className="resumebutton" href="https://drive.google.com/file/d/12sq7LvRV3baVDQ-Nlj_l1tl-Nr0Tijfw/view?usp=sharing">Resume</Button>
          </div>
        </Container>
      </Navbar>

      <div className="about-section" id="about">
        <Container>
          <Row className="about-row">
            {/* Left Column: Text */}
            <Col md={6} className="about-text">
              <h1><AnimatedText text="Hi, I'm Faizan Shaikh."/></h1>
              <p className="desc">
                I'm a Master's student at Kennesaw State University with 3 years of Software Development Experience. Explore my website and Get in Touch!
              </p>
              {/* <Button className="about-btn">Contact Me</Button> */}
              <div className="status-container">
                <span className="status-circle"></span>
                <span className="status-text">Open to Work</span>
              </div>
            </Col>

            {/* Right Column: Image */}
            <Col md={6} className="about-image">
              <Image className="myimg" src={myGIF} rounded/>
            </Col>
          </Row>
        </Container>
      </div>
      <div className="about-section">
        <Container>
        <h2 className="skills-title"><AnimatedText text="Technical Skills" /></h2>
        <Row>
          {skills.map((group, index) => (
            <Col md={6} key={index} className="mb-4">
              <Card className="skill-category">
                <div
                  className="skill-header"
                  style={{ background: group.color }}
                >
                  <h4>{group.title}</h4>
                </div>
                <div className="skill-items">
                  {group.items.map((item, i) => (
                    <div className="skill-icon" key={i}>
                      <div className="icon">{item.icon}</div>
                      <p>{item.name}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </Col>
          ))}
        </Row>
        </Container>
      </div>
      <div>
        <ExperienceSection />
      </div>
      <div>
        <ProjectSection />
      </div>
      <div>
        <ContactSection/>
      </div>
    </div>
  );
}

export default App;
