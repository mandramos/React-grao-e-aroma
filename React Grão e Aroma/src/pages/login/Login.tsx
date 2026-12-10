import './Login.css';
import lateral from '../../assets/img/café login.png'
import { useNavigate } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
// import authService from '../../services/authService';

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  const navigate = useNavigate();

  const logar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    setEnviando(true);
    setErro('');

    try {
      // await authService.logar(email, senha);
      navigate('/admProdutos');
    } catch {
      setErro('Não foi possível entrar. Email ou senha incorretos!');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-container">
        <div className="login-imagem">
          <img src={lateral} alt="Grão & Aroma" />
        </div>

        <form onSubmit={logar} className="login-formulario">
          <div className="login-conteudo">
            <div className="input-group">
              <label htmlFor="email">E-MAIL</label>
              <input
                type="email"
                id="email"
                placeholder="Ex: email@email.com"
                value={email}
                onChange={(evento) => setEmail(evento.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="senha">SENHA</label>
              <div className="campo-senha">
                <input
                  type={mostrarSenha ? 'text' : 'password'}
                  id="senha"
                  placeholder="Ex: Senha@123"
                  value={senha}
                  onChange={(evento) => setSenha(evento.target.value)}
                  required
                />
                
              </div>
            </div>

            {erro && (
              <p className="login-erro" role="alert">
                {erro}
              </p>
            )}

            <button type="submit" className="button1" disabled={enviando}>
              {enviando ? 'Conectando...' : 'Finalize aqui'}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default Login;