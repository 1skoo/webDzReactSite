import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__column">
          <h3 className="footer__title">Навигация</h3>
          <a href="#home" className="footer__link">Главная</a>
          <a href="#features" className="footer__link">Возможности</a>
          <a href="#about" className="footer__link">О проекте</a>
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">
          © {new Date().getFullYear()} Simple React Site. Все права защищены.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
