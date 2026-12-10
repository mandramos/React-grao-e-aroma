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
    const produtoId = Number(id || 1);

    setCarregando(true);
    setErro('');
    produtoService
      .buscar(produtoId)
      .then((dados) => setProduto(dados))
      .catch(() => setErro('Não foi possível carregar os detalhes do produto.'))
      .finally(() => setCarregando(false));
  }, [id]);

  if (carregando) {
    return (
      <main className="detalhe_pagina">
        <p className="detalhe_status">Carregando produto...</p>
      </main>
    );
  }

  if (erro || !produto) {
    return (
      <main className="detalhe_pagina">
        <p className="detalhe_status">{erro || 'Produto não encontrado.'}</p>
      </main>
    );
  }

  // Número do WhatsApp (55 + DDD + Número, sem espaços ou traços)
  const telefoneWhatsApp = '5511999999999';

  const precoFormatado = produto.precoPorKg.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  const mensagem = `Olá! Gostaria de comprar o café *${produto.nome}* (${precoFormatado} / kg) do site Grão & Aroma.`;
  const linkWhatsApp = `https://wa.me/${telefoneWhatsApp}?text=${encodeURIComponent(mensagem)}`;

  return (
    <main className="detalhe_pagina">
      <section className="produto">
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
        </div>

        <div className="produto_info">
          <span className="produto_subtitulo">{produto.descricaoCurta}</span>
          <h1 className="produto_nome">{produto.nome}</h1>

          <p className="produto_descricao">{produto.descricaoLonga}</p>

          <div className="avaliacao">
            <div className="avaliacao_topo">
              <span className="estrelas">★★★★★</span>
              <span className="avaliacao_nota">4.9 (128 avaliações)</span>
            </div>
            <p className="avaliacao_texto">
              “O melhor café que já tomei em casa. Doce, encorpado e muito equilibrado.”
            </p>
            <p className="avaliacao_autor">
              — Marina, SP · +120 pessoas compraram este mês
            </p>
          </div>

          <div className="produto_rodape">
            <div className="produto_preco_box">
              <span className="produto_preco_label">Valor por quilo</span>
              <span className="produto_preco">
                {precoFormatado} <small>/ kg</small>
              </span>
            </div>

            <a
              href={linkWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="botao"
            >
              Comprar
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}