import { Camera, Phone, Truck, Heart } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer glass-dark">
            <div className="container footer-content">
                <div className="footer-brand">
                    <h2 className="brand-font text-gradient-gold">Glow by Sophia</h2>
                    <p>Luxurious 93 Herbs Hair Oil for perfect, strong, and long hair. 100% Natural.</p>
                </div>

                <div className="footer-contact">
                    <h3>Contact Us</h3>
                    <div className="contact-item">
                        <Camera size={20} className="icon-gold" />
                        <a href="https://instagram.com/glowbysophia93" target="_blank" rel="noreferrer">@glowbysophia93</a>
                    </div>
                    <div className="contact-item">
                        <Phone size={20} className="icon-gold" />
                        <a href="tel:+212640178905">06 40 17 89 05</a>
                    </div>
                </div>

                <div className="footer-delivery">
                    <div className="delivery-badge">
                        <Truck size={24} className="icon-gold" />
                        <div>
                            <strong>Delivery Available</strong>
                            <p>Order now for doorstep delivery</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>Made with <Heart size={14} className="icon-pink" /> for beautiful hair. &copy; {new Date().getFullYear()} Glow by Sophia.</p>
            </div>
        </footer >
    );
};

export default Footer;
