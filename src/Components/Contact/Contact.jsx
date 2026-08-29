import './Contact.css';
import { FaMapMarkedAlt } from 'react-icons/fa';
import { FaPhone } from 'react-icons/fa';
import { FaEnvelope } from 'react-icons/fa';
import { FaClock } from 'react-icons/fa';
export default function Contact(){
    return(
        <section className='contact-section'>
            <div className="title">
                <h1>Contact Us</h1>
            </div>
            <div className="info">
                <div className="contact">
                    <div className="address">
                        <div className="icon">
                            <FaMapMarkedAlt />
                        </div>
                        <div>
                            <h3>Address</h3>
                            <p>Kart-e-now,Kabul,Afghanistan</p>
                        </div>
                    </div>
                    <div className="phone">
                        <div className="icon">
                            <FaPhone />
                        </div>
                        <div>
                            <h3>Phone</h3>
                            <p>+93777777777</p>
                        </div>
                    </div>
                    <div className="email">
                        <div className="icon">
                            <FaEnvelope />
                        </div>
                        <div>
                            <h3>Email</h3>
                            <p>info@bukhararestaurnat.af</p>
                        </div>
                    </div>
                    <div className="open">
                        <div className="icon">
                            <FaClock />
                        </div>
                        <div>
                            <h3>Opening Hours</h3>
                            <p>Saturday - Tuesday 08:00AM - 12:00PM</p>
                        </div>
                    </div>
                </div>
                <div className="order">
                    <div className="input">
                        <input type="text" placeholder="Your Name" />
                        <input type="email" placeholder="Your Email" />
                        <input type="text" placeholder="Your Message" style={{height: '12rem'}}/>
                    </div>
                    <div className="button">
                        <button className="btn">Send Message</button>
                    </div>
                </div>
            </div>
            <div className="map"></div>
        </section>
    );
}