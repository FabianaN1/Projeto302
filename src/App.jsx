import React from "react";
import Header from "./Components/Header";
import Inicio from "./Components/Inicio";
import Produtos from "./Components/Produtos";
import Sobre from "./Components/Sobre";
import Contato from "./Components/Contato";
import Footer from "./Components/Footer";
import "/src/CSS/global.css";

function App() {
  return (
    <div>
      <header>
        <Header />
      </header>

      <main>
        <Inicio />
        <Produtos />
        <Contato />
        <Sobre />
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default App;
