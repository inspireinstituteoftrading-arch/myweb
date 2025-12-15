import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <div className="footer-logo">
                                        <img src="/logo.png" alt="Inspire Institute of Trading Technologies" className="logo-image" />

                            <span className="logo-text">Inspire Institute of Trading Technologies</span>
                        </div>
                        <p className="footer-description">
                            Professional trading account handling services with SEBI compliance and transparent profit-sharing model.
                        </p>
                        {/* <div className="social-links">
                            <a href="#" className="social-link">📘</a>
                            <a href="#" className="social-link">🐦</a>
                            <a href="#" className="social-link">📸</a>
                            <a href="#" className="social-link">💼</a>
                        </div> */}
                    </div>

                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#benefits">Benefits</a></li>
                            <li><a href="#how-it-works">How It Works</a></li>
                            <li><a href="#testimonials">Testimonials</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Legal</h4>
                        <ul>
                            <li><Link to="/policy">Refund Policy & Disclaimer</Link></li>
                            <li><Link to="/policy">Terms & Conditions</Link></li>
                            <li><Link to="/policy">Privacy Policy</Link></li>
                            <li><Link to="/policy">SEBI Compliance</Link></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Contact</h4>
                        <ul>
                            <li>📧 inspireinstituteoftrading@gmail.com</li>
                            <li>📱 +91 99260 72079</li>
                            <li>📍 2ND Floor Geetanjali Tower , Elite Circle Jhansi [UP]-284001, India</li>
                            {/* <li>💬 Telegram Channel</li> */}
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} Inspire Institute of Trading Technologies. All rights reserved.</p>
                    <p className="disclaimer">
                        <strong>Disclaimer:</strong> Trading in financial markets involves risk. Past performance is not indicative of future results.
                        Please consult with a financial advisor before making investment decisions.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
