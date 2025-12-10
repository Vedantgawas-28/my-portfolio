import React, { useEffect } from "react";
import Typed from "typed.js";

function Hero() {
  useEffect(() => {
    const typed = new Typed(".typing-text", {
      strings: ["Web Developer", "Python Enthusiast", "Tech Learner"],
      typeSpeed: 70,
      backSpeed: 40,
      loop: true,
    });

    return () => typed.destroy();
  }, []);

  return (
    <section id="home" className="hero">
      <h1>Hello, I'm <span className="highlight">Vedant Gawas</span></h1>
      <h3 className="typing-text"></h3>
      <p>Crafting modern web applications with clean and smooth user experience.</p>
      
      {/* No Hire Me Button */}
    </section>
  );
}

export default Hero;
