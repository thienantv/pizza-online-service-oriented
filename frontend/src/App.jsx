import React, { useContext } from 'react';
import { AuthContext } from './context/AuthContext.jsx';
import { CartContext } from './context/CartContext.jsx';
import { AuthModalContext } from './context/AuthModalContext.jsx';
import { ToastContext } from './context/ToastContext.jsx';

// Import pages
import Home from './pages/Home.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderSuccess from './pages/OrderSuccess.jsx';
import Profile from './pages/Profile.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Reviews from './pages/Reviews.jsx';
import Wishlists from './pages/Wishlists.jsx';
import Admin from './pages/admin/Admin.jsx';
import NotFound from './pages/NotFound.jsx';

// Import components
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import AuthModal from './components/AuthModal.jsx';
import Toast from './components/Toast.jsx';
import Loading from './components/Loading.jsx';
import ChatButton from './components/ChatButton.jsx';
import BannerSlider from './components/BannerSlider.jsx';

const App = () => {
  const { isLoading, user } = useContext(AuthContext);
  const pathname = window.location.pathname;

  if (isLoading) {
    return <Loading />;
  }

  const isAdminPage = pathname === '/admin';

  const renderPage = () => {
    if (pathname === '/') return <Home />;
    if (pathname.startsWith('/product/')) {
      const id = pathname.split('/')[2];
      return <ProductDetail id={id} />;
    }
    if (pathname === '/cart') return <Cart />;
    if (pathname === '/checkout') return <Checkout />;
    if (pathname.startsWith('/order-success/')) {
      const id = pathname.split('/')[2];
      return <OrderSuccess orderId={id} />;
    }
    if (pathname === '/profile') return <Profile />;
    if (pathname === '/about') return <About />;
    if (pathname === '/contact') return <Contact />;
    if (pathname === '/reviews') return <Reviews />;
    if (pathname === '/wishlists') return <Wishlists />;
    if (pathname === '/admin') return <Admin />;
    return <NotFound />;
  };

  return (
    <div className="app">
      {!isAdminPage && <Header />}
      {!isAdminPage && <BannerSlider />}
      <main className="app-main">
        {renderPage()}
      </main>
      {!isAdminPage && <ChatButton />}
      {!isAdminPage && <Footer />}
      <AuthModal />
      <Toast />
    </div>
  );
};

export default App;
