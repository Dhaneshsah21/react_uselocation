import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ProductDetailsPage = () => {
    const location = useLocation();
    const navigate = useNavigate();


    const [productData, setProductData] = useState(null);

    useEffect(() => {
        if (location.state && location.state.product) {
            setProductData(location.state.product);
        } else {

        }
    }, [location.state]);

    const increasePrice = () => {
        if (productData) {
            setProductData(prev => ({
                ...prev,
                price: prev.price + 50
            }));
        }
    };

    if (!productData) {
        return (
            <div style={{ padding: '20px' }}>
                <p>No product data found. Go back to products.</p>
                <button onClick={() => navigate('/')}>Back</button>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1 style={{ color: '#2c3e50' }}>Product Details</h1>
            <div style={{ border: '1px solid #ddd', padding: '30px', borderRadius: '12px', background: '#f9f9f9', maxWidth: '450px', margin: '0 auto' }}>
                <img src={productData?.image} alt={productData.name} style={{ maxWidth: '100%', borderRadius: '12px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }} />
                <h2 style={{ color: '#2c3e50', marginTop: '16px' }}>{productData.name}</h2>
                <p style={{ fontStyle: 'italic', color: '#7f8c8d' }}>{productData.description}</p>

                <div style={{ margin: '20px 0', padding: '15px', background: '#fff', border: '1px solid #eee', borderRadius: '8px' }}>
                    <h3>Current Price: <span style={{ color: '#e74c3c', fontSize: '1.4em' }}>₹{productData.price.toLocaleString('en-IN')}</span></h3>
                    <p style={{ fontSize: '0.9em', color: '#95a5a6' }}>
                        (Initial Price passed from valid source: ₹{location.state?.product?.price.toLocaleString('en-IN')})
                    </p>
                </div>

                <button onClick={increasePrice} style={{ background: '#27ae60', marginRight: '10px' }}>
                    Increase Price (Local Update)
                </button>
                <br /><br />
                <button onClick={() => navigate(-1)} style={{ background: '#7f8c8d' }}>
                    Go Back
                </button>
            </div>
        </div>
    );
};

export default ProductDetailsPage;
