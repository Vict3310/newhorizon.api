import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import './Categories.css';

const Categories = ({ addToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('beauty');
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    'beauty',
    'fragrances',
    'furniture',
    'groceries',
    'smartphones',
    'laptops'
  ];

  const fetchCategoryProducts = async (category) => {
    try {
      setIsLoading(true);
      const response = await fetch(`https://dummyjson.com/products/category/${category}`);
      const result = await response.json();
      setProducts(result.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategoryProducts(selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="categories-page">
      <aside className="sidebar">
        <h2>Categories</h2>
        <ul>
          {categories.map((category) => (
            <li 
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? 'active' : ''}
            >
              {category}
            </li>
          ))}
        </ul>
      </aside>
      
      <main className="products-area">
        <h2>{selectedCategory} Products</h2>
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <ProductCard products={products} addToCart={addToCart} />
        )}
      </main>
    </div>
  );
};

export default Categories;
