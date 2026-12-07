
import Card from '../../components/card/Card';
import './ListaProdutos.css';


<main>
  <section className="produtos_banner">
    <div className="banner_container">
      <div className="box_texto_produtos">
        <span className="linha1">Café para todas as sensações</span>
        <span className="linha2">Encontre seu café,</span>
        <span className="linha3">viva seu momento</span>
        <p className="linha4">
          Conheça os cafés especiais da Grão &  Aroma, selecionados e
          torrados semanalmente para garantir a melhor experiência para você.
        </p>
      </div>
      <div className="foto_container">
        <img src="./FOTOS CAFÉ/Sensa Coffe - 9 - Editado.png" alt="Café" />
      </div>
    </div>
  </section>
  <div className="search-container">
    <form action="" className="search-form" role="search">
      <svg
        className="search-icon"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <input
        type="text"
        placeholder="Busque por nome, origem ou sabor..."
        className="search-input"
        aria-label="Buscar cafés"
      />
    </form>
  </div>
  <section className="corpo_catalogo">
    <div className="box_texto_principal">
      <span className="linha_box_text">nossa seleção</span>
      <span className="linha_box_text2">Cafés especiais</span>
    </div>
    <div className="cafes">
      <div className="foto_compra">
        <div className="descricao_produto">
          <img
            src="./FOTOS CAFÉ/Sensa Coffe - 13 - Editado.png"
            alt="Café Chocolatudo"
          />
          <span className="linha_descricao">sul de minas</span>
          <h2 className="linha_descricao2">Chocolatudo</h2>
          <span className="linha_descricao3">
            Chocolate especial, torra média
          </span>
          <hr />
        </div>
      </div>
      <div className="foto_compra">
        <div className="descricao_produto">
          <img
            src="./FOTOS CAFÉ/Sensa Coffe - 15 - Editado.png"
            alt="Café Aveludado"
          />
          <span className="linha_descricao">matas de minas</span>
          <h2 className="linha_descricao2">Aveludado</h2>
          <span className="linha_descricao3">
            Avelã tostado com caramelo salgado, torra média
          </span>
          <hr />
        </div>
      </div>
      <div className="foto_compra">
        <div className="descricao_produto">
          <img
            src="./FOTOS CAFÉ/Sensa Coffe - 14 - Editado.png"
            alt="Café Doçura"
          />
          <span className="linha_descricao">cerrado mineiro</span>
          <h2 className="linha_descricao2">Doçura</h2>
          <span className="linha_descricao3">
            Caramelo tostado com baunilha, torra média
          </span>
          <hr />
        </div>
      </div>
    </div>
    <div className="cafes2">
      <div className="foto_compra">
        <div className="descricao_produto">
          <img
            src="./FOTOS CAFÉ/Sensa Coffe - 10 - Editado.png"
            alt="Café Frescor"
          />
          <span className="linha_descricao">alta mogiana</span>
          <h2 className="linha_descricao2">Frescor</h2>
          <span className="linha_descricao3">
            Menta selecionada, torra média
          </span>
          <hr />
        </div>
      </div>
      <div className="foto_compra">
        <div className="descricao_produto">
          <img
            src="./FOTOS CAFÉ/Sensa Coffe - 11 - Editado.png"
            alt="Café Brisa Rosa"
          />
          <span className="linha_descricao">chapada diamantina</span>
          <h2 className="linha_descricao2">Brisa Rosa</h2>
          <span className="linha_descricao3">
            Frutas diversas vermelhas, torra clara
          </span>
          <hr />
        </div>
      </div>
      <div className="foto_compra">
        <div className="descricao_produto">
          <img
            src="./FOTOS CAFÉ/Sensa Coffe - 12 - Editado.png"
            alt="Café Mar Azul"
          />
          <span className="linha_descricao">mantiqueira</span>
          <h2 className="linha_descricao2">Mar Azul</h2>
          <span className="linha_descricao3">
            Macadâmia especial torrada, torra média
          </span>
          <hr />
        </div>
      </div>
    </div>
  </section>
</main>
