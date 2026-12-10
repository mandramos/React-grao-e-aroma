import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import produtoService from '../../services/produtoService';
import type { Produto } from '../../types/Produto';
import './DetProdutos.css';

export default function DetProdutos() {
  const { id } = useParams<{ id: string }>();
  const [produto, setProduto] = useState<Produto | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (!id) return;

    setCarregando(true);
    produtoService
      .buscar(Number(id))
      .then((dados) => setProduto(dados))
      .catch(() => setErro('Não foi possível carregar os detalhes do produto.'))
      .finally(() => setCarregando(false));
  }, [id]);

  if (carregando) {
    return (
      <main>
        <section>
          <p>Carregando produto...</p>
        </section>
      </main>
    );
  }

  if (erro || !produto) {
    return (
      <main>
        <section>
          <p>{erro || 'Produto não encontrado.'}</p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section>
        <div className="produto">
          <div className="produto_img">
            {produto.imagem ? (
              <img
                src={`http://localhost:3000/${produto.imagem}`}
                alt={produto.nome}
              />
            ) : (
              <div className="produto_saco">
                GRÃO
                <br />
                &amp; AROMA
              </div>
            )}
            <p className="produto_descricao">{produto.descricaoLonga}</p>
          </div>

          <div className="produto_info">
            <h1 className="produto_nome">{produto.nome}</h1>

            <div className="avaliacao">
              <div className="estrelas">★★★★★</div>
              <p className="avaliacao_texto">{produto.descricaoCurta}</p>
              <p className="avaliacao">
                — Marina, SP · +120 pessoas compraram este mês
              </p>
            </div>

            <div className="produto_rodape">
              <span className="produto_preco">
                {produto.precoPorKg.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })}{' '}
                / kg
              </span>
              <button className="botao">Comprar</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}