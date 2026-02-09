import React from "react";
import "/src/CSS/header.css";
function Header() {
  return (
    <header className="containerHeader" id="header">
      <div className="tituloHeader">
        <h1>Welcome to My App</h1>
      </div>
      <div className="navHeader">
        <div className="logoHeader">
          <span className="logoImagem">LogoTipo</span>
          <span className="textoLogo">Loja Virtual</span>
        </div>
        <nav className="containerMenuHeader">
          <a href="#inicio" className="menu">
            Inicio
          </a>
          <a href="#produtos" classname>
            Produtos
          </a>{" "}
          <a href="#contato">Contato</a>
          <a href="#sobre">Sobre</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
