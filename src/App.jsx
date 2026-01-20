import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProductPage from './ProductPage';
import ProductDetailsPage from './ProductDetailsPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<ProductPage />} />
          <Route path="/details" element={<ProductDetailsPage />} />
         
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
