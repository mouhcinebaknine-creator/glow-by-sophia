import { useState } from 'react';
import { CheckCircle, Truck, Package } from 'lucide-react';
import './Reservation.css';

const Reservation = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        city: '',
        offerId: '50ml'
    });
    const [submitted, setSubmitted] = useState(false);

    const offers = [
        { id: '50ml', title: '1x 50ml Bottle', price: 80, arabic: 'قنينة واحدة 50 مل (80 درهم)' },
        { id: '100ml', title: '1x 100ml Bottle', price: 150, arabic: 'قنينة واحدة 100 مل (150 درهم)' },
        { id: '2x100ml', title: 'Offer: 2x 100ml Bottles', price: 250, arabic: 'عرض: قنينتان 100 مل (250 درهم)' },
        { id: '3x50ml', title: 'Offer: 3x 50ml Bottles', price: 230, arabic: 'عرض: 3 قنينات 50 مل (230 درهم)' }
    ];

    const selectedOffer = offers.find(o => o.id === formData.offerId);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5001';
            const response = await fetch(`${apiUrl}/api/reservations`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                setSubmitted(true);
                window.scrollTo(0, 0);
            } else {
                alert('Erreur lors de la réservation. Veuillez réessayer.');
            }
        } catch (error) {
            console.error('Error submitting reservation:', error);
            alert('Erreur de connexion au serveur.');
        }
    };

    if (submitted) {
        return (
            <div className="reservation-page animate-fade-in container">
                <div className="success-message glass">
                    <CheckCircle size={64} className="icon-gold success-icon" />
                    <h2 className="brand-font">Thank You for Your Order!</h2>
                    <p className="arabic-text">شكراً لطلبك! سنتواصل معك قريباً لتأكيد التوصيل.</p>
                    <div className="order-details">
                        <p><strong>Name:</strong> {formData.name}</p>
                        <p><strong>Total:</strong> {selectedOffer.price} AED + Delivery</p>
                    </div>
                    <button onClick={() => window.location.href = '/'} className="btn-outline mt-4">Return Home</button>
                </div>
            </div>
        );
    }

    return (
        <div className="reservation-page animate-fade-in container">
            <div className="reservation-header text-center">
                <h1 className="brand-font text-gradient-gold">Reserve Your Bottle</h1>
                <p>Fill out the form below to order your 93 Herbs Hair Oil. Payment is upon delivery. <br /><strong style={{ color: 'var(--color-pink-dark)' }}>* Delivery is only available in Morocco (التوصيل في المغرب فقط)</strong></p>
            </div>

            <div className="reservation-content">
                <div className="order-summary glass-dark">
                    <h3 className="brand-font">Order Summary</h3>

                    <div className="product-item">
                        <div className="product-icon bg-pink-light">
                            <Package size={30} className="icon-pink" />
                        </div>
                        <div className="product-info">
                            <h4>93 Herbs Hair Oil</h4>
                            <p className="arabic-text">زيت المعجزة</p>
                        </div>
                        <div className="product-price">
                            {selectedOffer.price} AED
                        </div>
                    </div>

                    <div className="summary-calc">
                        <div className="calc-row">
                            <span>Selected Offer</span>
                            <span style={{ textAlign: 'right' }}>{selectedOffer.title} <br /><span className="arabic-text" style={{ fontSize: '0.85rem', color: 'var(--color-gold)' }}>{selectedOffer.arabic}</span></span>
                        </div>
                        <div className="calc-row delivery-row">
                            <span><Truck size={16} /> Delivery</span>
                            <span>Calculated at confirmation</span>
                        </div>
                        <div className="calc-total">
                            <span>Estimated Total</span>
                            <span className="text-gradient-gold fw-bold">{selectedOffer.price} AED</span>
                        </div>
                    </div>
                </div>

                <div className="reservation-form-container glass">
                    <h3 className="brand-font mb-4">Delivery Details</h3>
                    <form onSubmit={handleSubmit} className="reservation-form">
                        <div className="form-group">
                            <label htmlFor="name">Full Name <span className="arabic-text ml-2">(الاسم الكامل)</span></label>
                            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Enter your full name" />
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">Phone Number <span className="arabic-text ml-2">(رقم الهاتف)</span></label>
                            <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="e.g. 06 40 17 89 05" />
                        </div>

                        <div className="form-grid">
                            <div className="form-group">
                                <label htmlFor="city">City <span className="arabic-text ml-2">(المدينة)</span></label>
                                <select id="city" name="city" value={formData.city} onChange={handleChange} required>
                                    <option value="">Select City (اختر المدينة)</option>
                                    <option value="Casablanca">Casablanca (الدار البيضاء)</option>
                                    <option value="Rabat">Rabat (الرباط)</option>
                                    <option value="Marrakech">Marrakech (مراكش)</option>
                                    <option value="Tanger">Tanger (طنجة)</option>
                                    <option value="Agadir">Agadir (أكادير)</option>
                                    <option value="Fes">Fès (فاس)</option>
                                    <option value="Meknes">Meknès (مكناس)</option>
                                    <option value="Oujda">Oujda (وجدة)</option>
                                    <option value="Other">Other City (مدينة أخرى)</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="offerId">Select Offer <span className="arabic-text ml-2">(اختر العرض)</span></label>
                                <select id="offerId" name="offerId" value={formData.offerId} onChange={handleChange} required>
                                    {offers.map(offer => (
                                        <option key={offer.id} value={offer.id}>
                                            {offer.title} - {offer.price} AED
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="address">Detailed Address <span className="arabic-text ml-2">(العنوان بالتفصيل)</span></label>
                            <textarea id="address" name="address" rows="3" value={formData.address} onChange={handleChange} required placeholder="Building, Street, Area..."></textarea>
                        </div>

                        <button type="submit" className="btn-gold submit-btn w-100 mt-2">
                            Confirm Order (Cash on Delivery)
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Reservation;
