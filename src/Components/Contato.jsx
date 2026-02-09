import React from "react";

function Contato() {
  return (
    <section id="contato" className="containerContato">
      <h2 className="tituloContato">Envie uma Mensagem</h2>
      <form className="formContato">
        <label htmlFor="nome">Nome:</label>
        <input type="text" id="nome" name="nome" required />
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" required />
        <label htmlFor="mensagem">Mensagem:</label>
        <textarea id="mensagem" name="mensagem" rows="4" required></textarea>
        <button type="submit">Enviar</button>
      </form>
    </section>
  );
}

export default Contato;
