import './DetProdutos.css'

export default function DetProdutos() {

  return (
    <main>
      <section>
        <div className="produto">
          <div className="produto_img">
            <div className="produto_saco">
              GRÃO
              <br />
              &amp; AROMA
            </div>
            <p className="produto_descricao">
              Chocolate, caramelo e avelã. <br /> Corpo médio e finalização suave.{" "}
              <br /> Ideal para filtro e espresso.
            </p>
          </div>
          <div className="produto_info">
            <h1 className="produto_nome">Abraço</h1>
            <div className="avaliacao">
              <div className="estrelas">★★★★★</div>
              <p className="avaliacao_texto">
                “O melhor café que já tomei em casa. Doce e equilibrado.”
              </p>
              <p className="avaliacao">
                — Marina, SP · +120 pessoas compraram este mês
              </p>
            </div>
            <div className="produto_rodape">
              <span className="produto_preco">R$ 32,00</span>
              <button className="botao">Comprar</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
