import { useState } from 'react';
import "./ProductCard.css";

const ProductCard = ({ products, addToCart }) => {
    const [selectedProduct, setSelectedProduct] = useState(null);

    const getDiscount = (product) => {
        if (product.discountPercentage) {
            return Math.round(product.discountPercentage);
        }
        return 0;
    };

    const renderRating = (rating) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push(<span key={i} className="star filled">★</span>);
            } else {
                stars.push(<span key={i} className="star">★</span>);
            }
        }
        return stars;
    };

    return (
        <div className="product-card-container">
            {products.map((product, index) => (
                <div key={index} className="product-card">
                    
                    <div className="image-container">
                        {product.thumbnail ? (
                            <img src={product.thumbnail} alt={product.title} />
                        ) : (
                            <div className="placeholder-image">No Image</div>
                        )}
                        
                        {getDiscount(product) > 0 && (
                            <span className="discount-badge">-{getDiscount(product)}%</span>
                        )}
                        
                        <button 
                            className="quick-view-btn" 
                            onClick={() => setSelectedProduct(product)}
                        >
                            Quick View
                        </button>
                    </div>

                    <div className="details">
                        <p className="category-tag">{product.category}</p>
                        <h3 title={product.title}>{product.title}</h3>
                        
                        <div className="rating-container">
                            <span className="rating-stars">{renderRating(product.rating)}</span>
                            <span className="rating-value">({product.rating})</span>
                        </div>
                        
                        <div className="price-container">
                            <p className="price">${product.price}</p>
                            {product.discountPercentage && (
                                <p className="original-price">${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}</p>
                            )}
                        </div>
                        
                        <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                            <span>Add to Cart</span>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="9" cy="21" r="1"/>
                                <circle cx="20" cy="21" r="1"/>
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                            </svg>
                        </button>
                    </div>

                </div>
            ))}

            {selectedProduct && (
                <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-x" onClick={() => setSelectedProduct(null)}>×</button>
                        <div className="modal-body">
                            <img src={selectedProduct.thumbnail} alt={selectedProduct.title} />
                            <div className="modal-info">
                                <h2>{selectedProduct.title}</h2>
                                <p className="modal-price">${selectedProduct.price}</p>
                                <p className="modal-category">Category: {selectedProduct.category}</p>
                                <p className="modal-description">{selectedProduct.description}</p>
                                <p>Rating: {selectedProduct.rating} ⭐ | Stock: {selectedProduct.stock}</p>
                                <button className="modal-add-btn" onClick={() => addToCart(selectedProduct)}>Add to Cart</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductCard;
