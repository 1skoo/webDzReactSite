import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        Moi Site
      </div>

      <nav className="header__nav">
        <a href="#home" className="header__link">Главная</a>
        <a href="#features" className="header__link">Возможности</a>
        <a href="#about" className="header__link">О проекте</a>
      </nav>

      <button className="header__button">
        Sign in
      </button>
    </header>
  );
}

export default Header;
