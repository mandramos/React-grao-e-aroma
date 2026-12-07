import './Footer.css';
import logo from '../../assets/img/logo 2.png'

function Footer() {
    return (
        <footer>
        <div className="container footer_container">
            <img src={logo} alt=""/>
            <span>©café de verdade, para sentir</span>
            <nav>
                <a href="https://www.instagram.com" target='_blank'>Instagram</a>
                <a href="https://www.facebook.com" target='_blank'>Facebook</a>
            </nav>
        </div>
    </footer>
    )
}

export default Footer;