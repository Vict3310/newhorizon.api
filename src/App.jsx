import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Categories from './components/Categories';
import About from './components/About';
import Contact from './components/Contact';

const App = () => {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product) => {
        setCartItems([...cartItems, product]);
    };

    const removeFromCart = (indexToRemove) => {
        const updatedCart = cartItems.filter((_, index) => index !== indexToRemove);
        setCartItems(updatedCart);
    };

    return (
        <Router>
            <div className="app-container">
                <Header 
                    cartCount={cartItems.length} 
                    cartItems={cartItems} 
                    removeFromCart={removeFromCart} 
                />
                
                <Routes>
                    <Route path="/" element={<Home addToCart={addToCart} />} />
                    <Route path="/categories" element={<Categories addToCart={addToCart} />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
                
                <Footer />
            </div>
        </Router>
    );
};

export default App;
