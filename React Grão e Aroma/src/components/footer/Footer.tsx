import './Footer.css';
import { Link } from 'react-router-dom';
import logo from '../../assets/img/logo 2.png';


function Footer() {
    return(
    <footer>
  <div className="base_footer">
    <div className="footer_container">
      <img
        src={logo}
        alt="Grão & Aroma"
      />
      <span>©café de verdade, para sentir</span>
     <nav className="footer_links">
  <Link to="/">início</Link>
  <Link to="/nossa-historia">nossa história</Link>
  <Link to="/avaliacao">avaliação</Link>
  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
    instagram
  </a>
  <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
    whatsapp
  </a>
</nav>
    </div>
  </div>
</footer>

    )
}

export default Footer;