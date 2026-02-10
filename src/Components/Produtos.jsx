import React from "react";
import CardsProduto from "./CardsProduto";
import "/src/CSS/produto.css";

function Produtos() {
  return (
    <div id="produtos" className="containerProdutos">
      <h2 className="tituloProduto">Catálogo de Produtos</h2>
      <div className="containerListprod">
        <CardsProduto />
        <CardsProduto />
        <CardsProduto />
        <CardsProduto />
      </div>
    </div>
  );
}

export default Produtos;
