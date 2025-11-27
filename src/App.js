import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import About from './pages/About';
import Contact from './pages/Contact'


function App() {
  const [currentPage, setCurrentPage] = React.useState('home');
  const [cartItems, setCartItems] = React.useState([]);

  
  function addToCart(product) {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      
      setCartItems(cartItems.map(item =>
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  }

  function updateQuantity(id, newQuantity) {
    if (newQuantity <= 0) {
      removeFromCart(id);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === id 
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  }

  function removeFromCart(id) {
    setCartItems(cartItems.filter(item => item.id !== id));
  }

  function getCartCount() {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  function renderPage() {
    if (currentPage === 'home') {
      return <Home onPageChange={setCurrentPage} />;
    }
    if (currentPage === 'products') {
      return <Products onAddToCart={addToCart} />;
    }
    if (currentPage === 'cart') {
      return (
        <Cart
          cartItems={cartItems}
          onUpdateQty={updateQuantity}
          onRemove={removeFromCart}
        />
      );
    }
    if (currentPage === 'about') {
      return <About />;
    }
    if (currentPage === 'contact') {
      return <Contact />;
    }
    return <Home onPageChange={setCurrentPage} />;
  }

  return (
    <div className="app">
      <Header
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        cartCount={getCartCount()}
      />
      <main>{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;