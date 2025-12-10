import { FaInstagram, FaLinkedin, FaFacebook, FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <>
      {/* Social Media Links */}
      <div className="social-section">
        <a href="https://www.instagram.com/vedant_028_?igsh=dm40ZWtueGx5Z2R4&utm_source=qr" target="_blank" rel="noopener noreferrer">
          <FaInstagram />
        </a>

        <a href="https://www.linkedin.com/in/vedant-gawas-2433832b8/" target="_blank" rel="noopener noreferrer">
          <FaLinkedin />
        </a>

        <a href="https://www.facebook.com/rutuja.gawas.98" target="_blank" rel="noopener noreferrer">
          <FaFacebook />
        </a>

        <a href="https://github.com/Vedant%20Gawas-28" target="_blank" rel="noopener noreferrer">
          <FaGithub />
        </a>
      </div>

      {/* Footer Text */}
      <footer>
        © 2025 | Designed & Developed by Vedant Gawas
      </footer>
    </>
  );
}

export default Footer;
