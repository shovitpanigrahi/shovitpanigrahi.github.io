import cards from "virtual:insights";
import "./insights.css";
import { Recommendations } from "./Recommendations";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Expertise } from "./Expertise";
import { linkedin, sections } from "./content";
import { Contact } from "./Contact";
import { Hero } from "./Hero";
import { AnimatedSection } from "./ui";
import { Collections } from "./Collections";
import { useStory } from "./animations";
import "./design.css";
import "./hero.css";
import "./story.css";
import { Journey } from "./Journey";
import { Navigation, brand } from "./Navigation";

const social = (
  <a className="linkedin" href={linkedin}>
    LinkedIn ↗
  </a>
);
function App() {
  const [light, set] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      return saved
        ? saved === "light"
        : matchMedia("(prefers-color-scheme:light)").matches;
    } catch {
      return false;
    }
  });
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    try {
      localStorage.setItem("theme", light ? "light" : "dark");
    } catch {}
  }, [light]);
  useStory();
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#home">
        Skip to content
      </a>
      <Navigation light={light} toggle={() => set(!light)} />
      <main className="wrap">
        <Hero light={light} toggle={() => set(!light)} />
        <section id="about" aria-labelledby="story-heading">
          <div className="rule" />
          <div className="story-opening">
            <small>{sections[0].label}</small>
            <h2 id="story-heading">
              {sections[0].title}{" "}
              <span className="accent-text">{sections[0].accent}</span>
            </h2>
            <p>
              I've always found the questions behind things more interesting
              than the things themselves. Cybersecurity, as it turns out, gives
              me plenty of them.
            </p>
            <p>
              A business trusts a supplier with its data. A recovery plan
              promises that everything will be back up in four hours. A new
              technology promises to make life easier. Somewhere behind each of
              those promises is a question worth asking.
            </p>
            <p>And that's where I enjoy being.</p>
          </div>
          <div className="story-body">
            <p>
              My journey began at <strong>EY</strong>, where I learned that a
              good security assessment is as much about asking the right
              questions as it is about finding the right answers.{" "}
              <strong>KPMG</strong> introduced me to the world beyond security
              controls — regulation, business priorities and the decisions that
              shape them. At <strong>Nike</strong>, I get to see how these
              pieces fit together.
            </p>
            <p>
              Along the way, I've come to appreciate something quite simple:
            </p>
            <p className="story-belief">
              Before we can protect something,{" "}
              <em>we need to understand why it matters.</em>
            </p>
            <p>
              What interests me today goes beyond traditional cybersecurity. I'm
              curious about how businesses build trust, how they prepare for
              uncertainty and how they make responsible decisions in a world
              that rarely stands still.
            </p>
            <p>
              I'm four years into this journey, with more questions than when I
              started.
            </p>
            <p>And I quite like it that way.</p>
          </div>
        </section>
        <AnimatedSection index={1}>
          <Journey />
        </AnimatedSection>
        <AnimatedSection index={2}>
          <Expertise />
        </AnimatedSection>
        <Collections />
        <AnimatedSection index={5}>
          <Recommendations />
        </AnimatedSection>
        <AnimatedSection index={6}>
          <a className="all-posts" href="./insights/">
            View all insights ↗
          </a>
          <div className="latest" dangerouslySetInnerHTML={{ __html: cards }} />
        </AnimatedSection>
        <Contact />
      </main>
      <footer className="wrap">
        <div className="footer-main">
          <div>
            <div className="signature">{brand}</div>
            <p>Cybersecurity, governance and a healthy dose of curiosity.</p>
          </div>
          <div className="footer-nav" role="navigation" aria-label="Footer">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#expertise">Expertise</a>
            <a href="#certificates">Credentials</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-links">
            {social}
            <a href="#home">Back to the beginning ↑</a>
          </div>
        </div>
        <div className="fine-print">
          <span>© {new Date().getFullYear()} Shovit Panigrahi.</span>
          <span>
            An independent personal website. Views expressed are my own and do
            not represent my current or former employers.
          </span>
        </div>
      </footer>
    </MotionConfig>
  );
}
document.documentElement.classList.add("js");
createRoot(document.getElementById("app")!).render(<App />);
