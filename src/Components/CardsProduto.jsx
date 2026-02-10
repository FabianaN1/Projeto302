import "/src/CSS/cardsproduto.css";

function CardsProduto() {
  return (
    <div className="containerCardProduto">
      <img
        src="https://images.samsung.com/is/image/samsung/p6pim/br/qn100qn80fgxzd/gallery/br-qled-100qn80f-qn100qn80fgxzd-547904626?$Q90_1248_936_F_PNG$"
        alt=""
        className="imagemCard"
      />

      <h3 className="descricaoCard">Produtos Selecionados</h3>
      <div className="containerPrecoBotao">
        <span className="precoCard">R$ 199.90</span>
        <button className="botaoCard">Comprar</button>
      </div>
    </div>
  );
}

export default CardsProduto;
