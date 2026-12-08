import './Login.css';
import logo from '../../assets/img/logo 2.png'
import { useNavigate } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
//import authService from '../../services/authService';

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  const navigate = useNavigate();

  const logar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    setEnviando(true);
    setErro('');

    try {
     // await authService.logar(email, senha);
      navigate('/admProdutos')
    } catch {
      setErro('Não foi possível entrar. Email ou senha incorretos!!!');
    } finally {
      setEnviando(false);
    }
  }
  return (
    <>
      <main>
        <section className="login">
          <form onSubmit={logar} className="signup-form" action="#" method="POST">
            <div className="container">
              <img src={logo} alt="" />
              <div className="formulario">
                <div className="input-group linha1">
                  <label htmlFor="email">E-MAIL</label>
                  <input
                    type="text"
                    id="email"
                    placeholder="Ex: email@email.com"
                    value={email}
                    onChange={evento => setEmail(evento.target.value)}
                    required
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="password"> SENHA</label>
                  <div className="linha3">
                    <input
                      type="password"
                      id="senha"
                      placeholder="Ex: Senha@123"
                      value={senha}
                      onChange={evento => setSenha(evento.target.value)}
                      required
                    />
                    {erro && <p role='alert'>{erro}</p>}
                        <button type='submit' disabled={enviando}>{enviando ? 'conectando...' : "conectar"}</button>
                    {/* <button type="button" aria-label="Mostrar senha">
                      <svg
                        width={16}
                        height={16}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx={12} cy={12} r={3} />
                      </svg>
                    </button> */}
                  </div>
                </div>
                <div className="container_login linha2">
                  <button className="button1">Finalize aqui</button>
                </div>
              </div>
            </div>
          </form>
        </section>
      </main>
    </>
  )
}

export default Login;
