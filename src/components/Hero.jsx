import React from 'react';
import './Hero.css';

const Hero = () => {
    const scrollToProducts = () => {
        const productsSection = document.getElementById('products-section');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hero">
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="hero-title">
                    Discover Amazing <span>Products</span>
                </h1>
                <p className="hero-subtitle">
                    Shop the latest trends with unbeatable prices and premium quality
                </p>
                <div className="hero-cta">
                    <button className="cta-primary" onClick={scrollToProducts}>
                        Shop Now
                    </button>
                    <button className="cta-secondary">
                        Learn More
                    </button>
                </div>
                <div className="hero-stats">
                    <div className="stat">
                        <span className="stat-number">10K+</span>
                        <span className="stat-label">Products</span>
                    </div>
                    <div className="stat">
                        <span className="stat-number">50K+</span>
                        <span className="stat-label">Customers</span>
                    </div>
                    <div className="stat">
                        <span className="stat-number">4.8</span>
                        <span className="stat-label">Rating</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
