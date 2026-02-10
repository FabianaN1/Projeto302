import React from "react";
import "/src/CSS/sobre.css";

function Sobre() {
  return (
    <section className="containerSobre" id="sobre">
      <h2 className="tituloSobre">Nossa Equipe</h2>
      <p className="paragrafoSobre">
        Somos uma equipe dedicada a oferecer os melhores produtos e serviços aos
        nossos clientes.
      </p>
      <ul className="listaSobre">
        <li>Ana Silva - Fundadora e CEO</li>
        <li>Bruno Souza - Diretor de Marketing</li>
        <li>Carla Mendes - Gerente de Produto</li>
        <li>Diego Ferreira - Desenvolvedor Chefe</li>
      </ul>
    </section>
  );
}

export default Sobre;
