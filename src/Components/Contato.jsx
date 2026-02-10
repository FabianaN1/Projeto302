import React from "react";
import "/src/CSS/contato.css";

function Contato() {
  return (
    <section id="contato" className="containerContato">
      <h2 className="tituloContato">Envie uma Mensagem</h2>
      <form className="formContato">
        <label htmlFor="nome">Nome:</label>
        <input type="text" id="nome" className="form" name="nome" required />
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" className="form" name="email" required />
        <label htmlFor="mensagem">Mensagem:</label>
        <textarea
          id="mensagem"
          className="form"
          name="mensagem"
          rows="4"
          required
        ></textarea>
        <button type="submit" className="botaoContato">
          Enviar
        </button>
      </form>
    </section>
  );
}

export default Contato;
