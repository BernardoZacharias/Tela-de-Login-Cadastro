import "./App.css";
import imagem from "./assets/Imagem-Active.jpg";

function App() {
  return (
    <div className="container">
      <div className="left">
        <img src={imagem} alt="banner" />
      </div>

      <div className="right">
        <div className="box">
          <h1>Activesoft</h1>

          <h2>Fazer login</h2>

          <input type="text" placeholder="Digite seu login..." />
          <input type="password" placeholder="Digite sua senha..." />

          <button>ENTRAR</button>

          <a href="/">Esqueci meu login ou senha</a>
        </div>
      </div>
    </div>
  );
}

export default App;