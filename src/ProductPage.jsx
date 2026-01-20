import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductPage = () => {
    const navigate = useNavigate();

    const product = {
        id: 1,
        name: 'Premium Wireless Headphones',
        price: 15999,
        description: 'High-quality noise-cancelling headphones with long battery life.',
        image: '/headphones.png'
    };

    const handleNavigate = () => {

        navigate('/details', { state: { product } });
    };

    return (
        <div className="product-card">
            <h2 style={{ color: '#333' }}>Products</h2>
            <div style={{ border: '1px solid #e0e0e0', padding: '20px', borderRadius: '12px', maxWidth: '450px', background: '#fff', width: '100%' }}>
                <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: '8px', objectFit: 'cover' }} />
                <h3 style={{ color: '#2c3e50', marginBottom: '8px' }}>{product.name}</h3>
                <p style={{ color: '#e74c3c', fontSize: '1.2em', fontWeight: 'bold' }}>₹{product.price.toLocaleString('en-IN')}</p>
                <button onClick={handleNavigate} style={{ marginTop: '10px', background: '#3498db' }}>
                    View Details
                </button>
            </div>
        </div>
    );
};

export default ProductPage;
