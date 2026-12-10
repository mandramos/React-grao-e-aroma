
import './Home.css'
import imgBanner from '../../assets/img/banner.png';
import { Link } from 'react-router-dom';
import categoria1 from '../../assets/img/achocolatadoedoce.jpg'
import categoria2 from '../../assets/img/amendoadosecremoso.jpg'
import categoria3 from '../../assets/img/frutadoerefrescante.jpg'
import historia from '../../assets/img/historia.jpg'


function Home() {

  return (
    <>
  
  <main>
  <h1>Pagina inicial grao e Aroma</h1>
  <section className="home_banner">
    <div className="home_container banner_container">
      <div className="box_texto">
        <span>
          Cada xicara,
          <br />
          uma nova sensação
        </span>
        <img className="img_mobile" src={imgBanner} alt="" />
        <p>
          Cada grão selecionado revela uma experiência sensorial única. <br />{" "}
          Descubra o café que dialoga com o seu paladar.
        </p>
        <Link to= "./produtos">Escolha seu café</Link>
      </div>
      <Link to= "./produtos">
      <img src={imgBanner} alt="" />
      </Link>
    </div>
  </section>
  <section className="container_cafes">
    <div className="home_subtitulo">
      <h2>Categorias</h2>
      <hr />
      <div className="cafes">
        <Link to= "/produtos?categoria=1">
        <div className="vermelha_e_silvestre">
          <img src={categoria1} alt="" />
        </div>
        </Link>
        <Link to="/produtos?categoria=2">
        <div className="cacau_e_fineza">
          <img src={categoria2}alt="" />
        </div>
        </Link>
        <Link to="/produtos?categoria=3">
        <div className="sitrico_e_brilho">
          <img src={categoria3} alt="" />
        </div>
        </Link>
      </div>
    </div>
  </section>
  <section className="nossa_historia" id="historia">
    <div className="historia_container">
      <div className="historia_conteudo">
        <span className="historia_destaque">GRÃO E AROMA</span>
        <h2>Uma história que começa em cada xícara.</h2>
        <p>
          A Grão e Aroma nasceu da paixão pelo café e da vontade de transformar
          momentos simples em experiências especiais. Acreditamos que cada café
          possui uma identidade própria. Por isso, exploramos aromas, sabores e
          combinações sensoriais para criar experiências únicas e
          personalizadas. Mais do que servir café, queremos despertar sensações
          a cada gole.
        </p>
      </div>
      <div className="historia_img">
        <img
          src={historia}
          alt="Café artesanal da Grão e Aroma"
        />
      </div>
    </div>
  </section>
</main>

  
 
</>
  )
}

export default Home;
