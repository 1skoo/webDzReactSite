import React from "react";
import "./Content.css";

function Content() {
  return (
    <main className="content" id="home">
      <section className="content__hero">
        <h1 className="content__title">Учебный проект на React</h1>
        <p className="content__subtitle">
          Knigga lubit kushat 
        </p>
        <div className="content__actions">
          <a href="#features" className="content__primary-link">
            Узнать больше
          </a>
          <a href="#about" className="content__secondary-link">
            О проекте
          </a>
        </div>
      </section>

      <section className="content__section" id="features">
        <h2 className="content__section-title">Что реализовано</h2>
        <ul className="content__list">
          <li className="content__list-item">
            Header, Content и Footer.
          </li>
          <li className="content__list-item">
            Knigga
          </li>
          <li className="content__list-item">
            Knigga
          </li>
        </ul>
      </section>

      <section className="content__section" id="about">
        <h2 className="content__section-title">О проекте</h2>
        <p className="content__text">
          Site normas kaif kaif
        </p>
      </section>
    </main>
  );
}

export default Content;
