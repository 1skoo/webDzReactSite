// src/App.js
import React from "react";
import Header from "./components/Header/Header";
import Content from "./components/Content/Content";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  return (
    <div className="page">
      <Header />
      <Content />
      <Footer />
    </div>
  );
}

export default App;
