import "./Footer.css";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
export default function Footer(){
    return(
        <section className="footer-section">
            <div className="info">
                <h1><span>Bukhara</span><br />Restaurant</h1>
                <p>2024 Bukhara Restaurant</p>
            </div>
            <div className="icons">
                <FaFacebook />
                <FaInstagram />
                <FaWhatsapp />
            </div>
        </section>
    );
}