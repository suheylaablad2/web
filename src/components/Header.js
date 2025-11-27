import React from 'react';

function Header(props) {
  return (
    <header>
      <div className="container">
        <div className="header-content">
          <div className="logo" onClick={() => props.onPageChange('home')}>
            <span>💄</span>
            <h1>S & D Beauty</h1>
          </div>

          <nav>
            <button
              onClick={() => props.onPageChange('home')}
              className={props.currentPage === 'home' ? 'active' : ''}
            >
              Home
            </button>

            <button
              onClick={() => props.onPageChange('products')}
              className={props.currentPage === 'products' ? 'active' : ''}
            >
              Products
            </button>

            <button
              onClick={() => props.onPageChange('about')}
              className={props.currentPage === 'about' ? 'active' : ''}
            >
              About
            </button>

            <button
              onClick={() => props.onPageChange('contact')}
              className={props.currentPage === 'contact' ? 'active' : ''}
            >
              Contact
            </button>

            <button
              onClick={() => props.onPageChange('cart')}
              className={props.currentPage === 'cart' ? 'active' : ''}
            >
              🛒 Cart ({props.cartCount})
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;