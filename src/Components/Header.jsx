import React from "react";
import "/src/CSS/header.css";
function Header() {
  return (
    <header className="containerHeader" id="header">
      <div className="navHeader">
        <div className="logoHeader">
          <span className="logoImagem">LogoTipo</span>
          <span className="textoLogo">Loja Virtual</span>
        </div>
        <nav className="containerMenuHeader">
          <a href="#inicio" className="menu">
            Inicio
          </a>
          <a href="#produtos" className="menu">
            Produtos
          </a>
          <a href="#contato" className="menu">
            Contato
          </a>
          <a href="#sobre" className="menu">
            Sobre
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
