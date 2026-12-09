import './ListaProdutos.css';
import banner from '../../assets/img/Sensa Coffe - 9 - Editado.png';
import Card from '../../components/card/Card';
import { useEffect, useState } from 'react';
import type { Produto } from '../../types/Produto';
import produtoService from '../../services/produtoService';
import { useSearchParams } from 'react-router-dom';

function ListaProdutos() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [parametros, setParametros] = useSearchParams();
  const busca = (parametros.get('q') ?? '').toLocaleLowerCase('pt-BR');
  const categoria = Number(parametros.get('categoria'));

  useEffect(() => {
    produtoService
      .listar()
      .then((lista) => {
        setProdutos(lista);
        console.log(lista);
      })
      .catch(() => setErro('Não foi possível carregar os produtos!'))
      .finally(() => setCarregando(false));
  }, []);

  const visiveis = produtos.filter(
    (produto) =>
      produto.ativo &&
      (!categoria || produto.categoriaIds.includes(categoria)) &&
      (!busca ||
        `${produto.nome} ${produto.descricaoCurta}`
          .toLocaleLowerCase('pt-BR')
          .includes(busca))
  );

  function handleBusca(valor: string) {
    const novosParams = new URLSearchParams(parametros);
    if (valor) {
      novosParams.set('q', valor);
    } else {
      novosParams.delete('q');
    }
    setParametros(novosParams);
  }

  return (
    <>
      <main>
        <section className="produtos_banner">
          <div className="banner_container">
            <div className="box_texto_produtos">
              <span className="linha1">Café para todas as sensações</span>
              <span className="linha2">Encontre seu café,</span>
              <span className="linha3">viva seu momento</span>
              <p className="linha4">
                Conheça os cafés especiais da Grão &amp; Aroma, selecionados e
                torrados semanalmente para garantir a melhor experiência para
                você.
              </p>
            </div>
            <div className="foto_container">
              <img src={banner} alt="Café" />
            </div>
          </div>
        </section>

        <div className="search-container">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="search-form"
            role="search"
          >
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
              value={parametros.get('q') ?? ''}
              onChange={(e) => handleBusca(e.target.value)}
            />
          </form>
        </div>

        <section className="container prod_container corpo_catalogo">
          <div className="box_texto_principal box_h2">
            <span className="linha_box_text">nossa seleção</span>
            <h1 className="linha_box_text2">Cafés especiais</h1>
            <hr />
          </div>

          {carregando && <p>Carregando produtos...</p>}
          {erro && <p>{erro}</p>}
          {!carregando && !erro && visiveis.length === 0 && (
            <p>Nenhum produto encontrado.</p>
          )}

          <div className="prod_cards">
            {visiveis.map((produto) => {
              return (
                <Card
                  id={produto.id}
                  key={produto.id}
                  imgProduto={`http://localhost:3000/${produto.imagem}`}
                  nome={produto.nome}
                  descricao={produto.descricaoCurta}
                  valor={produto.precoPorKg}
                  quantidadeAvaliacoes={10}
                  nota={9.5}
                />
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
}

export default ListaProdutos;