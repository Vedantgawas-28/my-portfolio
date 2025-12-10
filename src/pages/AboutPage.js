import { motion } from "framer-motion";
import { useEffect } from "react";
import Typed from "typed.js";

function AboutPage() {

  useEffect(() => {
    new Typed(".typing-title", {
      strings: ["About Me", "Who Am I?", "My Journey"],
      typeSpeed: 65,
      backSpeed: 40,
      loop: true
    });
  }, []);

  return (
    <motion.div 
      className="page"
      initial={{opacity:0, y:20}}
      animate={{opacity:1, y:0}}
      transition={{duration:0.6}}
    >
      <h2 className="typing-title"></h2>
      <p>
        Hi, I'm Vedant Ramkrishana Gawas — a passionate technology enthusiast currently pursuing my Bachelor of Technology (B.Tech) degree at DKTE Society’s Textile & Engineering Institute, Maharashtra.  

I come from the peaceful town of Dodamarg in Sindhudurg district, and my journey from a small-town environment to the world of software development has shaped my mindset, work ethic, and curiosity toward technology.

I enjoy building meaningful projects using modern technologies such as html,css,js Python, React, Django, . Whether it’s solving real-world problems, creating interactive interfaces, or exploring new frameworks — I love turning ideas into functioning digital solutions.

Beyond coding, I believe in continuous learning, improving daily, and experimenting with new technologies. My goal is to grow as a developer and contribute to impactful software that solves real human problems — and hopefully inspire others to build, learn, and innovate.

      </p>
    </motion.div>
  );
}

export default AboutPage;
