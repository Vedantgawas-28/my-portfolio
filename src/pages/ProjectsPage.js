import { useState } from "react";
import { motion } from "framer-motion";

function ProjectsPage() {
  const [selected, setSelected] = useState(null);

  const projects = [
    {
      title: "Simple JavaScript Apps",
      desc: "A collection of 30+ mini web applications built using JavaScript for self-learning and improving logical thinking.",
      zip: "/js_apps.zip"   // ZIP file in public folder
    },
    {
      title: "Student Mentoring App",
      desc: "Matches mentors and mentees with database-driven logic and a clean user interface.",
      zip: "/student_mentoring.zip"  // ZIP file in public folder
    },
    {
      title: "Cyber Bullying Detection System (Deep Learning)",
      desc: "A deep learning-based system that identifies harmful or offensive messages using NLP, text preprocessing, and neural network models. Currently under development.",
      zip: null  // No ZIP yet, you can add later
    }
  ];

  return (
    <motion.div 
      className="page"
      initial={{opacity:0, y:20}}
      animate={{opacity:1, y:0}}
      transition={{duration:0.5}}
    >
      <h2>My Projects</h2>

      <div className="project-list">
        {projects.map((p, idx) => (
          <div 
            key={idx} 
            className="project-card"
            onClick={() => setSelected(p)}
          >
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>

      {/* Modal Section */}
      {selected && (
        <div className="modal">
          <div className="modal-content">
            <h3>{selected.title}</h3>
            <p>{selected.desc}</p>

            {/* Conditional ZIP download */}
            {selected.zip && (
              <a 
                href={selected.zip}
                download
                className="download-project-btn"
              >
                Download Project ZIP
              </a>
            )}

            <button className="btn" onClick={() => setSelected(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default ProjectsPage;
