import { Link } from 'react-router-dom';
import './Card.css';

interface CardProps {
  id: number | string;
  imgProduto: string;
  nome: string;
  descricao: string;
  valor: number;
  quantidadeAvaliacoes: number;
  nota: number;
}

function Card({
  id,
  imgProduto,
  nome,
  descricao,
  valor,
  quantidadeAvaliacoes,
  nota,
}: CardProps) {
  return (
    <div className="prod_card">
      <figure>
        <img src={imgProduto} alt={nome} />
      </figure>

      <h2>
        <Link to={`/detalheProduto/${id}`}>{nome}</Link>
      </h2>

      <p className="card_desc">{descricao}</p>

      <div className="card_rodape">
        <span>
          {valor.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          })}
        </span>
        <div className="card_av">
          <span>★ {nota}</span>
          <span>({quantidadeAvaliacoes})</span>
        </div>
      </div>
    </div>
  );
}

export default Card;