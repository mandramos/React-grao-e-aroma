
import './Login.css'; 
import 



<main>
  <section className="login">
    <form className="signup-form" action="#" method="POST">
      <div className="container">
        <img src="img/Design  - 1 - Editado (1).png" alt="" />
        <div className="formulario">
          <div className="input-group linha1">
            <label htmlFor="email">E-MAIL</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="voce@exemplo.com"
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password"> SENHA</label>
            <div className="linha3">
              <input
                type="password"
                id="password"
                name="password"
                placeholder="No mínimo 6 caracteres"
                minLength={6}
                required
              />
              <button type="button" aria-label="Mostrar senha">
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
              </button>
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
