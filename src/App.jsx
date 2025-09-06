import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaBootstrap,
  FaReact,
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";
import { SiTypescript, SiFramer } from "react-icons/si";
import { FiExternalLink } from "react-icons/fi";
import { CiStar } from "react-icons/ci";
import { IoIosStar } from "react-icons/io";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function App() {
  return (
    <div className="app">
      <NavBar />
      <Hero />
      <Skills />
      <Projects />
      <Footer />
    </div>
  );
}

function NavBar() {
  return (
    <nav className="navbar">
      <ul>
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#projects">Projects</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
}
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const wordVariant = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

function Hero() {
  const paragraph1 = `Hello! My name is Reem and I enjoy creating things that live on the internet.`;
  const paragraph2 = `Since then, I've had the opportunity to collaborate with some talented professionals, which has sharpened my skills and helped me grow faster. These days, I'm all about building accessible and inclusive digital products that make a difference. I also enjoy dabbling in design and illustration whenever I can.`;

  const renderParagraph = (text) =>
    text.split(" ").map((word, i) => (
      <motion.span
        key={i}
        variants={wordVariant}
        style={{ display: "inline-block", whiteSpace: "pre" }}
      >
        {word + " "}
      </motion.span>
    ));
  return (
    <div className="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{
          type: "spring",
          stiffness: 45,
          damping: 18,
          duration: 1.2,
        }}
        viewport={{ once: false }}
      >
        <h3 className="hero-title">About Me</h3>

        <motion.p
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
        >
          {renderParagraph(paragraph1)}
        </motion.p>

        <motion.p
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
        >
          {renderParagraph(paragraph2)}
        </motion.p>
      </motion.div>

      <motion.div
        className="hero-img"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
      >
        <img src="Reeem.jpg" alt="Reem" />
      </motion.div>
    </div>
  );
}

const iconsArr = [
  { component: FaHtml5, label: "HTML5", color: "#E44D26" },
  { component: FaCss3, label: "CSS3", color: "#1572B6" },
  { component: FaJs, label: "JavaScript", color: "#F7DF1E" },
  { component: FaBootstrap, label: "Bootstrap", color: "#7952B3" },
  { component: SiTypescript, label: "TypeScript", color: "#3178C6" },
  { component: FaReact, label: "React", color: "#61DAFB" },
  { component: SiFramer, label: "Framer Motion", color: "#0055FF" },
  { component: FaGithub, label: "GitHub", color: "#fff" },
];

function Skills() {
  return (
    <div className="skills">
      <h3 className="skill-title">My Skills</h3>
      <div className="skill">
        {iconsArr.map((icon) => (
          <SkillIcon icon={icon} key={icon.label} />
        ))}
      </div>
    </div>
  );
}
function SkillIcon({ icon }) {
  console.log(icon);
  let Icon = icon.component;
  return (
    <div className="skill-section">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
        style={{ display: "inline-block", color: icon.color }}
      >
        <Icon size={70} />
      </motion.div>
      <div className="icon-label">{icon.label}</div>
    </div>
  );
}

const projectArr = [
  {
    link: "3lafein.png",
    name: "3la fe!n",
    tools:
      "3la-Fein – A React-based social outing planner using React Router & CSS. Features personalized suggestions, a random pick button, and group outing coordination.",
    href: "https://github.com/AbdalrahmanEmara/3la-Fein.git",
    demo: "https://3la-fein.vercel.app/",
  },
  {
    link: "usePopcorn.png",
    name: "usePopcorn",
    tools:
      "Built a React movie app using useEffect & useState to fetch data, search movies, manage a watchlist, and let users rate what they watched.",
    href: "https://github.com/reemmustaffa/firstUseEffect.git",
    demo: "https://usepopcorn-ten-ashy.vercel.app/",
  },
  {
    link: "eatnsplit.png",
    name: "eat-n-split",
    tools:
      "Built EatNSplit with React — a smart bill-splitting app using state management to track friends, expenses, and split bills based on what each person ate.",
    href: "https://github.com/reemmustaffa/EatNSplit.git",
    demo: "https://eat-n-split-tawny.vercel.app/",
  },
  {
    link: "weather.png",
    name: "Weather App",
    tools:
      "Developed a responsive weather app with HTML, CSS, and JavaScript, fetching real-time data from a public API and dynamically updating the DOM.",
    href: "https://github.com/reemmustaffa/WeatherApp.git",
    demo: "https://weather-app-sigma-eosin-89.vercel.app/",
  },
  {
    link: "CRUD.png",
    name: "CRUD",
    tools:
      "Built a simple CRUD app with HTML, CSS, and JavaScript, featuring dynamic DOM updates, event handling, and local data storage.",
    href: "https://github.com/reemmustaffa/CRUDS.git",
    demo: "https://crud-mocha-two-77.vercel.app/",
  },
  {
    link: "Dashboard.png",
    name: "DashBoard",
    tools:
      "Built a fully responsive, mobile-first landing page using HTML5 & CSS3 with a clean, modern UI.",
    href: "https://github.com/reemmustaffa/Template_4.git",
    demo: "https://dashboard-orcin-six-65.vercel.app/",
  },
];

function Projects() {
  return (
    <div className="projects" id="projects">
      <h3 className="project-title">My Projects</h3>
      <div className="project-section">
        {projectArr.map((project) => (
          <Project project={project} key={project.name} />
        ))}
      </div>
    </div>
  );
}

function Project({ project }) {
  const storageKey = `star-${project.name}`;
  const [isFull, setIsFull] = useState(() =>
    JSON.parse(localStorage.getItem(storageKey) || "false")
  );

  useEffect(
    function () {
      localStorage.setItem(storageKey, JSON.stringify(isFull));
    },
    [isFull, storageKey]
  );
  return (
    <div className="project">
      <img src={project.link} alt={project.name} />
      <h3 className="project-name">{project.name}</h3>
      {/* <ul>
        {project.tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul> */}
      <p className="project-subtitle">{project.tools}</p>
      <div className="project-end">
        <div className="project-icons">
          <a href={project.href} target="_blank">
            <FaGithub style={{ color: "#c4c4c4" }} size={25} />
          </a>
          <a href={project.demo} target="_blank">
            <FiExternalLink style={{ color: "#d388c0" }} size={25} />
          </a>
        </div>
        <div onClick={() => setIsFull((f) => !f)}>
          {isFull ? (
            <IoIosStar style={{ color: "#f5c518" }} size={35} />
          ) : (
            <CiStar style={{ color: " #aaa" }} size={35} />
          )}
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="footer" id="contact">
      <div className="footer-content">
        <h3 className="footer-title">Get in touch</h3>
        <p className="footer-subtitle">
          I’m interested in freelance opportunities – especially ambitious or
          large projects. However, if you have other request or question, don’t
          hesitate to use the form
        </p>
        <div className="social-icons">
          <a href="https://www.linkedin.com/in/reem-mustafaa/" target="_blank">
            <FaLinkedin style={{ color: "#0A66C2" }} size={35} />
          </a>
          <a href="https://github.com/reemmustaffa" target="_blank">
            <FaGithub style={{ color: "#000" }} size={35} />
          </a>
          <a
            href="https://www.facebook.com/reem.mustafa.760437/?_rdc=1&_rdr#"
            target="_blank"
          >
            <FaFacebook style={{ color: "#1877F2" }} size={35} />
          </a>
          <a href="https://www.instagram.com/reemmustaffa/" target="_blank">
            <FaInstagram style={{ color: "#E1306C" }} size={35} />
          </a>
        </div>
      </div>

      <form className="footer-form">
        <div className="inputs">
          <div className="input-group ">
            <label>Your name</label>
            <input type="text" />
          </div>

          <div className="input-group">
            <label>your email</label>
            <input type="email" />
          </div>
        </div>
        <div className="input-group ">
          <label>Your message</label>
          <textarea rows={5} />
        </div>

        <motion.button
          className="footer-button"
          initial="rest"
          whileHover="hover"
          animate="rest"
        >
          <motion.span
            className="button-text"
            variants={{
              rest: { color: "#d388c0" },
              hover: { color: "#fff", transition: { duration: 0.3 } },
            }}
          >
            Send Message
          </motion.span>
          <motion.span
            className="hover-line"
            variants={{
              rest: { scaleX: 0 },
              hover: {
                scaleX: 1,
                transition: { duration: 0.3, ease: "easeOut" },
              },
            }}
          />
        </motion.button>
      </form>
    </div>
  );
}
