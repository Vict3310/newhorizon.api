import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <section className="about-hero">
                <h1>About Us</h1>
                <p>Your trusted destination for quality products at amazing prices</p>
            </section>

            <section className="about-content">
                <div className="about-section">
                    <h2>Who We Are</h2>
                    <p>
                        We are a leading e-commerce platform dedicated to providing customers with 
                        the best shopping experience. Founded in 2024, we've quickly grown to become 
                        a trusted name in online retail.
                    </p>
                </div>

                <div className="about-section">
                    <h2>Our Mission</h2>
                    <p>
                        Our mission is to make quality products accessible to everyone at fair prices.
                        We carefully curate our product selection to ensure every item meets our 
                        high standards of quality and value.
                    </p>
                </div>

                <div className="about-section">
                    <h2>Why Choose Us</h2>
                    <ul>
                        <li>Wide selection of quality products</li>
                        <li>Competitive pricing</li>
                        <li>Fast and reliable shipping</li>
                        <li>Excellent customer support</li>
                        <li>Secure payment options</li>
                        <li>Easy returns and exchanges</li>
                    </ul>
                </div>

                <div className="about-stats">
                    <div className="stat-item">
                        <span className="stat-number">10,000+</span>
                        <span className="stat-label">Products</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">50,000+</span>
                        <span className="stat-label">Happy Customers</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">500+</span>
                        <span className="stat-label">Brands</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">4.8</span>
                        <span className="stat-label">Average Rating</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
