import React, { useState } from 'react';
import './ProductListing.css';

const ProductListing = () => {
  const [selectedImages, setSelectedImages] = useState({});

  const products = [
    {
      id: 1,
      title: "Premium Wireless Headphones",
      currentPrice: 299.99,
      originalPrice: 399.99,
      discount: 25,
      rating: 4.5,
      reviews: 1247,
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=300&fit=crop'
      ],
      description: "Premium wireless headphones with noise cancellation technology. Features include 40+ hour battery life, premium memory foam ear cushions, and Bluetooth 5.0 connectivity.",
      features: ["Noise Cancellation", "40+ Hour Battery", "Bluetooth 5.0", "Built-in Mic"]
    },
    {
      id: 2,
      title: "Bluetooth Earbuds Pro",
      currentPrice: 149.99,
      originalPrice: 199.99,
      discount: 25,
      rating: 4.3,
      reviews: 892,
      images: [
        'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=300&fit=crop'
      ],
      description: "Wireless earbuds with premium sound quality and long battery life. Perfect for workouts and daily use with sweat resistance and touch controls.",
      features: ["Sweat Resistant", "Touch Controls", "20 Hour Battery", "Premium Sound"]
    },
    {
      id: 3,
      title: "Smart Watch Series 5",
      currentPrice: 399.99,
      originalPrice: 499.99,
      discount: 20,
      rating: 4.7,
      reviews: 2156,
      images: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop'
      ],
      description: "Advanced smartwatch with health monitoring and fitness tracking. Features heart rate monitoring, GPS, and water resistance up to 50m.",
      features: ["Heart Rate Monitor", "GPS Tracking", "Water Resistant", "7 Day Battery"]
    },
    {
      id: 4,
      title: "Wireless Gaming Mouse",
      currentPrice: 79.99,
      originalPrice: 99.99,
      discount: 20,
      rating: 4.4,
      reviews: 567,
      images: [
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1605773527852-c546a8584ea3?w=400&h=300&fit=crop'
      ],
      description: "High-performance wireless gaming mouse with RGB lighting. Features 25K DPI sensor, programmable buttons, and ultra-lightweight design.",
      features: ["25K DPI Sensor", "RGB Lighting", "Programmable Buttons", "Ultra Lightweight"]
    },
    {
      id: 5,
      title: "Mechanical Keyboard RGB",
      currentPrice: 129.99,
      originalPrice: 159.99,
      discount: 19,
      rating: 4.6,
      reviews: 943,
      images: [
        'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&h=300&fit=crop'
      ],
      description: "Mechanical keyboard with customizable RGB backlighting. Features Cherry MX switches, aluminum frame, and detachable USB-C cable.",
      features: ["Cherry MX Switches", "RGB Backlighting", "Aluminum Frame", "Detachable Cable"]
    },
    {
      id: 6,
      title: "4K Gaming Monitor",
      currentPrice: 599.99,
      originalPrice: 799.99,
      discount: 25,
      rating: 4.8,
      reviews: 3421,
      images: [
        'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&h=300&fit=crop'
      ],
      description: "27-inch 4K gaming monitor with 144Hz refresh rate. Features HDR support, 1ms response time, and AMD FreeSync technology.",
      features: ["4K Resolution", "144Hz Refresh", "HDR Support", "1ms Response"]
    },
    {
      id: 7,
      title: "Wireless Charging Pad",
      currentPrice: 49.99,
      originalPrice: 69.99,
      discount: 29,
      rating: 4.2,
      reviews: 234,
      images: [
        'https://images.unsplash.com/photo-1609592806598-04d4d2d88548?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1609592806598-04d4d2d88548?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1609592806598-04d4d2d88548?w=400&h=300&fit=crop'
      ],
      description: "Fast wireless charging pad compatible with all devices. Features 15W fast charging, LED indicator, and non-slip design.",
      features: ["15W Fast Charging", "LED Indicator", "Non-slip Design", "Universal Compatibility"]
    },
    {
      id: 8,
      title: "Portable Bluetooth Speaker",
      currentPrice: 89.99,
      originalPrice: 119.99,
      discount: 25,
      rating: 4.5,
      reviews: 1567,
      images: [
        'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop'
      ],
      description: "Waterproof portable speaker with 20-hour battery life. Features 360-degree sound, built-in microphone, and rugged design.",
      features: ["20 Hour Battery", "360° Sound", "Waterproof", "Built-in Mic"]
    }
  ];

  const handleImageSelect = (productId, imageIndex) => {
    setSelectedImages(prev => ({
      ...prev,
      [productId]: imageIndex
    }));
  };

  const handleAddToCart = (product) => {
    alert(`Added ${product.title} to cart!`);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }
    
    return stars;
  };

  return (
    <div className="product-listing">
      <div className="products-list">
        {products.map((product) => {
          const selectedImageIndex = selectedImages[product.id] || 0;
          
          return (
            <div key={product.id} className="product-item">
              <div className="product-image-section">
                <div className="image-container">
                  <img 
                    src={product.images[selectedImageIndex]} 
                    alt={product.title}
                    className="product-image"
                  />
                  <div className="discount-badge">
                    -{product.discount}%
                  </div>
                </div>
                
                <div className="thumbnail-gallery">
                  {product.images.map((image, index) => (
                    <div 
                      key={index}
                      className={`thumbnail ${selectedImageIndex === index ? 'active' : ''}`}
                      onClick={() => handleImageSelect(product.id, index)}
                    >
                      <img src={image} alt={`${product.title} ${index + 1}`} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="product-details">
                <h3 className="product-title">{product.title}</h3>
                
                <div className="rating-section">
                  <div className="stars">
                    {renderStars(product.rating)}
                  </div>
                  <span className="rating-text">{product.rating}</span>
                  <span className="reviews-count">({product.reviews})</span>
                </div>

                <div className="price-section">
                  <span className="current-price">${product.currentPrice}</span>
                  <span className="original-price">${product.originalPrice}</span>
                  <span className="savings">Save ${(product.originalPrice - product.currentPrice).toFixed(2)}</span>
                </div>

                <p className="product-description">{product.description}</p>

                <div className="features-list">
                  {product.features.map((feature, index) => (
                    <span key={index} className="feature-tag">{feature}</span>
                  ))}
                </div>

               
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductListing; 