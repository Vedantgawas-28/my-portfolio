import { motion } from "framer-motion";
import "./Skills.css";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaJava, FaDatabase, FaGitAlt } from "react-icons/fa";
import { SiDjango, SiFlask } from "react-icons/si";

const skills = [
  { icon: <FaHtml5 />, name: "HTML" },
  { icon: <FaCss3Alt />, name: "CSS" },
  { icon: <FaJs />, name: "JavaScript" },
  { icon: <FaReact />, name: "React" },
  { icon: <FaPython />, name: "Python" },
  { icon: <SiDjango />, name: "Django" },
  { icon: <SiFlask />, name: "Flask" },
  { icon: <FaJava />, name: "Java" },
  { icon: <FaDatabase />, name: "SQL" },
  { icon: <FaGitAlt />, name: "Git" },
];


function SkillsPage() {
  return (
    <motion.div 
      className="skills-page"
      initial={{opacity:0, y:20}}
      animate={{opacity:1, y:0}}
      transition={{duration:0.6}}
    >
      <h2 className="skill-title">My Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="skill-bubble"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0]
            }}
            transition={{
              duration: 3 + index * 0.5,
              repeat: Infinity,
              repeatType: "mirror",
            }}
          >
            <div className="icon">{skill.icon}</div>
            <p>{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default SkillsPage;
