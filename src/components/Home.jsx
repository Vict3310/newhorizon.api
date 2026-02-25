import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import Search from './Search';
import Hero from './Hero';
import './Home.css';

const Home = ({ addToCart }) => {
    const [products, setProducts] = useState([]);  
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = [
        { id: 'all', name: 'All Products' },
        { id: 'beauty', name: 'Beauty' },
        { id: 'fragrances', name: 'Fragrances' },
        { id: 'furniture', name: 'Furniture' },
        { id: 'groceries', name: 'Groceries' },
        { id: 'smartphones', name: 'Smartphones' },
        { id: 'laptops', name: 'Laptops' },
        { id: 'mens-shirts', name: "Men's Shirts" },
        { id: 'mens-shoes', name: "Men's Shoes" },
        { id: 'womens-dresses', name: "Women's Dresses" },
        { id: 'womens-shoes', name: "Women's Shoes" },
        { id: 'watches', name: 'Watches' }
    ];

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
        }, 500);

        return () => clearTimeout(timer);
    }, [searchTerm]);

    useEffect(() => {
        const fetchProducts = async () => {
            let url;
            if (selectedCategory !== 'all') {
                url = debouncedSearchTerm 
                    ? `https://dummyjson.com/products/search?q=${encodeURIComponent(debouncedSearchTerm)}&category=${selectedCategory}`
                    : `https://dummyjson.com/products/category/${selectedCategory}?limit=30`;
            } else {
                url = debouncedSearchTerm 
                    ? `https://dummyjson.com/products/search?q=${encodeURIComponent(debouncedSearchTerm)}`
                    : 'https://dummyjson.com/products?limit=30';
            }

            try {
                setIsLoading(true);
                setErrorMessage('');
                const response = await fetch(url);
                
                if (!response.ok) {
                    throw new Error(`API request failed with status ${response.status}`);
                }
                
                const result = await response.json();
                setProducts(result.products);
                
                console.log('DummyJSON API Response:', result);
            } catch (error) {
                console.error('Error fetching products:', error);
                setProducts([]);
                setErrorMessage('Failed to fetch products. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, [debouncedSearchTerm, selectedCategory]);

    return (
        <div className="home-container">
            <Hero />
            
            <div className="home-content" id="products-section">
                <div className="search-container">
                    <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                </div>
                
                <div className="products-layout">
                    <aside className="category-sidebar">
                        <h3 className="sidebar-title">Categories</h3>
                        <ul className="category-list">
                            {categories.map((category) => (
                                <li 
                                    key={category.id}
                                    className={`category-item ${selectedCategory === category.id ? 'active' : ''}`}
                                    onClick={() => setSelectedCategory(category.id)}
                                >
                                    {category.name}
                                </li>
                            ))}
                        </ul>
                    </aside>
                    
                    <main className="products-section">
                        <h1 className="products-title">
                            {selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name}
                        </h1>
                        {isLoading ? (
                            <div className="loading-container">
                                <div className="loader"></div>
                                <p>Loading products...</p>
                            </div>
                        ) : errorMessage ? (
                            <p className='error-message'>{errorMessage}</p>
                        ) : products.length === 0 ? (
                            <p className="no-products">No products found</p>
                        ) : (
                            <ProductCard products={products} addToCart={addToCart} />
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Home;
