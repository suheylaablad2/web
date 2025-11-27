import React from 'react';

function Home(props) {
  return (
    <div>
      <section className="hero">
        <div className="container">
          <h2>High Quality  Beauty</h2>
          <p>Makeup Store</p>
          <button
            className="btn-primary"
            onClick={() => props.onPageChange('products')}
          >
            Shop Now
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;