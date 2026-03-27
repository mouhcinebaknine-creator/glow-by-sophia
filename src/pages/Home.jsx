import { Link } from 'react-router-dom';
import { ShieldCheck, Droplets, Activity, Sparkles, MoveRight } from 'lucide-react';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page animate-fade-in">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <div className="hero-text glass">
                        <h1 className="brand-font text-gradient-gold">Glow by Sophia</h1>
                        <h2 className="arabic-text">زيت مثالي لشعر طويل وقوي</h2>
                        <p className="hero-description">
                            Luxurious 93 Herbs Hair Oil. A concentrated formula for intensive hair care.
                            Nourish your hair to boost its health and shine.
                        </p>
                        <div className="hero-price">
                            <span className="price-tag arabic-text">فقط بـ 80 درهماً</span>
                            <span className="price-tag-en">Only <br /> 80 AED</span>
                        </div>
                        <Link to="/reservation" className="btn-gold hero-btn">
                            <span>Order Now</span>
                            <MoveRight size={20} />
                        </Link>
                    </div>
                    <div className="hero-image glass-dark overflow-hidden p-0">
                        <img src="/hero.png" alt="Glow by Sophia 93 Herbs Hair Oil" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '14px' }} />
                    </div>
                </div>
            </section>

            {/* Gallery / Products Section */}
            <section className="product-gallery">
                <div className="container">
                    <div className="section-header">
                        <h2 className="brand-font">منتجاتنا</h2>
                        <p>Our Collection</p>
                    </div>
                    <div className="gallery-grid">
                        <div className="gallery-card glass">
                            <img src="/0.jpg" alt="Glow by Sophia Hair Oil" className="gallery-img" />
                        </div>
                        <div className="gallery-card glass">
                            <img src="/1.jpg" alt="Glow by Sophia Hair Oil" className="gallery-img" />
                        </div>
                        <div className="gallery-card glass">
                            <img src="/2.jpg" alt="Glow by Sophia Hair Oil" className="gallery-img" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="benefits">
                <div className="container">
                    <div className="section-header">
                        <h2 className="brand-font">زيت المعجزة</h2>
                        <p>The Miracle Oil</p>
                    </div>

                    <div className="benefits-grid">
                        <div className="benefit-card glass">
                            <ShieldCheck size={40} className="icon-pink" />
                            <h3 className="arabic-text">يقلل تساقط الشعر بشكل كبير</h3>
                            <p>Significantly reduces hair loss</p>
                        </div>
                        <div className="benefit-card glass">
                            <Activity size={40} className="icon-pink" />
                            <h3 className="arabic-text">يطول الشعر ويعزز نموه</h3>
                            <p>Lengthens hair and promotes growth</p>
                        </div>
                        <div className="benefit-card glass">
                            <Droplets size={40} className="icon-pink" />
                            <h3 className="arabic-text">ينشط الدورة الدموية في الفروة</h3>
                            <p>Stimulates blood circulation in the scalp</p>
                        </div>
                        <div className="benefit-card glass">
                            <Sparkles size={40} className="icon-pink" />
                            <h3 className="arabic-text">مناسب لجميع أنواع الشعر</h3>
                            <p>Suitable for all hair types</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Usage Section */}
            <section className="usage-section glass-dark">
                <div className="container usage-content">
                    <div className="usage-text">
                        <h2 className="brand-font text-gradient-gold">طريقة الاستعمال</h2>
                        <ul className="arabic-text usage-list">
                            <li>١. مشطي شعرك قبل وضع الزيت.</li>
                            <li>٢. ضعي كمية مناسبة على فروة الرأس.</li>
                            <li>٣. دلكي بلطف لمدة ٣-٥ دقائق.</li>
                            <li>٤. اتركيه من ٣-٥ ساعات، ثم اغسلي الشعر.</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container cta-container glass">
                    <h2 className="brand-font">Transform Your Hair Today</h2>
                    <p>Get the authentic Glow by Sophia 93 Herbs Hair Oil delivered to your door.</p>
                    <Link to="/reservation" className="btn-gold">Reserve Your Bottle</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
