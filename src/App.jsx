import { useState } from 'react';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductTable } from './components/ProductTable';

// Mock product data
const initialProducts = [
  { id: 1, name: 'Laptop Dell XPS 15', stock: 45 },
  { id: 2, name: 'Wireless Mouse Logitech', stock: 120 },
  { id: 3, name: 'USB-C Cable 2m', stock: 15 },
  { id: 4, name: 'Monitor Samsung 27"', stock: 32 },
  { id: 5, name: 'Mechanical Keyboard', stock: 8 },
  { id: 6, name: 'Webcam HD 1080p', stock: 55 },
  { id: 7, name: 'Headphones Sony WH-1000XM4', stock: 18 },
  { id: 8, name: 'Desk Lamp LED', stock: 67 },
  { id: 9, name: 'External SSD 1TB', stock: 42 },
  { id: 10, name: 'Smartphone Stand', stock: 95 },
  { id: 11, name: 'HDMI Cable 3m', stock: 12 },
  { id: 12, name: 'Power Bank 20000mAh', stock: 28 },
  { id: 13, name: 'Bluetooth Speaker', stock: 73 },
  { id: 14, name: 'Laptop Bag', stock: 19 },
  { id: 15, name: 'Phone Case iPhone 14', stock: 156 },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [products, setProducts] = useState(initialProducts);

  const handleLogin = () => {
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentPage('login');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const handleAddProduct = (newProduct) => {
    const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0;
    const product = {
      ...newProduct,
      id: maxId + 1,
    };
    setProducts([...products, product]);
  };

  const handleEditProduct = (updatedProduct) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  if (currentPage === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (currentPage === 'dashboard') {
    return (
      <DashboardPage
        products={products}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <ProductsPage
      products={products}
      onNavigate={handleNavigate}
      onAddProduct={handleAddProduct}
      onEditProduct={handleEditProduct}
      onDeleteProduct={handleDeleteProduct}
      onLogout={handleLogout}
    />
  );
}
