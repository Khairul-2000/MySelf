import Image from "next/image";
import {
  FiArrowUpRight,
  FiArrowUp,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import portrait from "./images/my_self.png";
import ThemeToggle from "./theme-toggle";

const newTab = { target: "_blank", rel: "noopener noreferrer" };
const github = "https://github.com/Khairul-2000";
const linkedin = "https://www.linkedin.com/in/khairul-islam-6a0601195/";
const email = "kahirulislam135@gmail.com";
const projects = [
  {
    title: "MeterSnap",
    repo: "MeterSnap",
    art: "meter",
    tech: "YOLOv8 · PaddleOCR · Flask",
    description:
      "Read an electricity meter from a phone photo. I used YOLO to locate the display, then passed the cropped image to PaddleOCR to extract the digits.",
  },
  {
    title: "Bengali textbook assistant",
    repo: "EducationalBot",
    art: "book",
    tech: "Tesseract · LangChain · GPT-4",
    description:
      "Students can ask questions about a scanned Bengali textbook. I cleaned the OCR output and indexed short passages so follow-up questions can draw on the relevant text.",
  },
  {
    title: "Pomegranate growth analysis",
    repo: "Pomagranate-Growth-Analysis-with-Yolo",
    art: "fruit",
    tech: "Python · YOLOv5 · YOLOv8",
    description:
      "I trained YOLOv5 and YOLOv8 on orchard photographs to distinguish five stages of growth, from bud to ripe pomegranate.",
  },
];
export default function Home() {
  return (
    <div className="shell" id="top">
      <header>
        <a href="#top" className="mark" aria-label="Khairul Islam home">
          KI<span>.</span>
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a {...newTab} href="/about.pdf">
            Résumé <FiArrowUpRight />
          </a>
        </nav>
        <ThemeToggle />
      </header>
      <main>
        <section className="intro" aria-labelledby="name">
          <div className="bio">
            <div className="label role">AI Developer</div>
            <h1 id="name">
              Khairul Islam<span>.</span>
            </h1>
            <p>
              I build AI agents and the backends they run on. At Sparketech
              Agency, I lead development of Pluto, a shopping assistant that
              helps people find products and check out.
            </p>
            <div className="actions">
              <a className="primary" href={"mailto:" + email}>
                <FiMail />
                Get in touch
              </a>
              <a {...newTab} href={github} aria-label="GitHub">
                <FiGithub />
              </a>
              <a {...newTab} href={linkedin} aria-label="LinkedIn">
                <FiLinkedin />
              </a>
            </div>
          </div>
          <figure>
            <div className="portrait">
              <Image
                src={portrait}
                alt="Khairul Islam"
                priority
                sizes="(max-width: 700px) 180px, 340px"
              />
            </div>
            <figcaption>
              <FiMapPin /> Dhaka, Bangladesh
            </figcaption>
          </figure>
        </section>
        <section id="work">
          <div className="heading">
            <h2>Selected work</h2>
            <a {...newTab} href={github + "?tab=repositories"}>
              All projects <FiArrowUpRight />
            </a>
          </div>
          {projects.map((p) => (
            <a
              {...newTab}
              className="project"
              key={p.repo}
              href={github + "/" + p.repo}
            >
              <div className={"art " + p.art}>
                <Image
                  src={"/" + p.art + ".svg"}
                  width={200}
                  height={140}
                  alt=""
                />
              </div>
              <div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="stack">{p.tech}</div>
              </div>
              <span className="source">
                <FiGithub />
                Code <FiArrowUpRight />
              </span>
            </a>
          ))}
        </section>
        <section id="about" className="details">
          <h2>Experience</h2>
          <div>
            <div className="line">
              <h3>AI Developer</h3>
              <small>Mar 2025 — Present</small>
            </div>
            <strong>Sparketech Agency</strong>
            <p>
              On Pluto, I use LangGraph to keep track of a shopping conversation
              as it moves from recommendations to cart updates and checkout. The
              agent uses tools to read and update product and cart data.
            </p>
            <p>
              I also build FastAPI services for real-time chat, document
              processing and image analysis. For multilingual search, I work
              with embeddings and vector databases including FAISS, Pinecone and
              Chroma.
            </p>
          </div>
        </section>
        <section className="details">
          <h2>Education</h2>
          <div>
            <div className="line">
              <h3>East West University</h3>
              <small>2020 — 2024</small>
            </div>
            <p>B.Sc. in Computer Science &amp; Engineering · CGPA 3.48/4.00</p>
            <h3 className="courses">Certifications</h3>
            <p>Multi AI Agent Systems with crewAI · DeepLearning.AI, 2025</p>
            <a
              {...newTab}
              href="https://static.frontendmasters.com/ud/c/c8c76b262a/AYUIUpryxz/api-design-nodejs-v4.pdf"
            >
              API Design in Node.js, v4 · Frontend Masters, 2024{" "}
              <FiArrowUpRight />
            </a>
          </div>
        </section>
      </main>
      <footer id="contact">
        <h2>Get in touch</h2>
        <a className="email" href={"mailto:" + email}>
          {email} <FiArrowUpRight />
        </a>
        <div className="bottom">
          <a {...newTab} href={github}>
            GitHub <FiArrowUpRight />
          </a>
          <a {...newTab} href={linkedin}>
            LinkedIn <FiArrowUpRight />
          </a>
          <a href="#top">
            Back to top <FiArrowUp />
          </a>
        </div>
      </footer>
    </div>
  );
}
