import { Navigate, Route, Routes } from 'react-router-dom';
import { CartProvider } from './cart/CartContext';
import StoreLayout from './components/StoreLayout';
import DashboardPage from './pages/DashboardPage';
import ProductsPage from './pages/ProductsPage';
import AccountPage from './pages/AccountPage';

function App() {
  return (
    <CartProvider>
      <StoreLayout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </StoreLayout>
    </CartProvider>
  );
}

export default App;
