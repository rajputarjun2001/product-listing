import React, { useState } from 'react';
import './AdminPanel.css';

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    currentPrice: '',
    originalPrice: '',
    discount: '',
    rating: '',
    reviews: '',
    description: '',
    features: '',
    image1: '',
    image2: '',
    image3: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create new product object
    const newProduct = {
      id: Date.now(), // Simple ID generation
      title: formData.title,
      currentPrice: parseFloat(formData.currentPrice),
      originalPrice: parseFloat(formData.originalPrice),
      discount: parseInt(formData.discount),
      rating: parseFloat(formData.rating),
      reviews: parseInt(formData.reviews),
      description: formData.description,
      features: formData.features.split(',').map(feature => feature.trim()).filter(feature => feature),
      images: [
        formData.image1,
        formData.image2,
        formData.image3
      ].filter(image => image) // Only include non-empty image URLs
    };

    // Add to products list
    setProducts(prev => [...prev, newProduct]);

    // Reset form
    setFormData({
      title: '',
      currentPrice: '',
      originalPrice: '',
      discount: '',
      rating: '',
      reviews: '',
      description: '',
      features: '',
      image1: '',
      image2: '',
      image3: ''
    });

    alert('Product added successfully!');
  };

  const deleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(prev => prev.filter(product => product.id !== productId));
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <p>Manage your product inventory</p>
      </div>

      <div className="admin-container">
        {/* Add Product Form */}
        <div className="form-section">
          <h2>Add New Product</h2>
          <form onSubmit={handleSubmit} className="product-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title">Product Title *</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter product title"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="currentPrice">Current Price ($) *</label>
                <input
                  type="number"
                  id="currentPrice"
                  name="currentPrice"
                  value={formData.currentPrice}
                  onChange={handleInputChange}
                  required
                  step="0.01"
                  min="0"
                  placeholder="299.99"
                />
              </div>
              <div className="form-group">
                <label htmlFor="originalPrice">Original Price ($) *</label>
                <input
                  type="number"
                  id="originalPrice"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleInputChange}
                  required
                  step="0.01"
                  min="0"
                  placeholder="399.99"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="discount">Discount (%) *</label>
                <input
                  type="number"
                  id="discount"
                  name="discount"
                  value={formData.discount}
                  onChange={handleInputChange}
                  required
                  min="0"
                  max="100"
                  placeholder="25"
                />
              </div>
              <div className="form-group">
                <label htmlFor="rating">Rating (1-5) *</label>
                <input
                  type="number"
                  id="rating"
                  name="rating"
                  value={formData.rating}
                  onChange={handleInputChange}
                  required
                  min="1"
                  max="5"
                  step="0.1"
                  placeholder="4.5"
                />
              </div>
              <div className="form-group">
                <label htmlFor="reviews">Number of Reviews *</label>
                <input
                  type="number"
                  id="reviews"
                  name="reviews"
                  value={formData.reviews}
                  onChange={handleInputChange}
                  required
                  min="0"
                  placeholder="1247"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full-width">
                <label htmlFor="description">Product Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  placeholder="Enter detailed product description..."
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full-width">
                <label htmlFor="features">Features (comma-separated) *</label>
                <input
                  type="text"
                  id="features"
                  name="features"
                  value={formData.features}
                  onChange={handleInputChange}
                  required
                  placeholder="Noise Cancellation, 40+ Hour Battery, Bluetooth 5.0, Built-in Mic"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="image1">Image URL 1 *</label>
                <input
                  type="url"
                  id="image1"
                  name="image1"
                  value={formData.image1}
                  onChange={handleInputChange}
                  required
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
              <div className="form-group">
                <label htmlFor="image2">Image URL 2</label>
                <input
                  type="url"
                  id="image2"
                  name="image2"
                  value={formData.image2}
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
              <div className="form-group">
                <label htmlFor="image3">Image URL 3</label>
                <input
                  type="url"
                  id="image3"
                  name="image3"
                  value={formData.image3}
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-btn">
                Add Product
              </button>
              <button 
                type="button" 
                className="reset-btn"
                onClick={() => setFormData({
                  title: '',
                  currentPrice: '',
                  originalPrice: '',
                  discount: '',
                  rating: '',
                  reviews: '',
                  description: '',
                  features: '',
                  image1: '',
                  image2: '',
                  image3: ''
                })}
              >
                Reset Form
              </button>
            </div>
          </form>
        </div>

        {/* Products List */}
        <div className="products-section">
          <h2>Current Products ({products.length})</h2>
          {products.length === 0 ? (
            <div className="no-products">
              <p>No products added yet. Add your first product above!</p>
            </div>
          ) : (
            <div className="products-list">
              {products.map((product) => (
                <div key={product.id} className="product-item">
                  <div className="product-image">
                    <img 
                      src={product.images[0] || 'https://via.placeholder.com/100x100?text=No+Image'} 
                      alt={product.title}
                    />
                  </div>
                  <div className="product-info">
                    <h3>{product.title}</h3>
                    <p className="price">${product.currentPrice} <span className="original">${product.originalPrice}</span></p>
                    <p className="discount">-{product.discount}%</p>
                    <p className="rating">★ {product.rating} ({product.reviews} reviews)</p>
                  </div>
                  <div className="product-actions">
                    <button 
                      className="delete-btn"
                      onClick={() => deleteProduct(product.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel; 