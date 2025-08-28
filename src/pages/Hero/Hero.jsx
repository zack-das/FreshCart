import React from 'react';
import './Hero.css';

function Hero() {
	return(
	<>
  <div className="hero">
    <div className="heroStart">
      <div>
        <h1>Fresh From Farm to Table</h1>
      </div>
      <p>Discover the freshest fruits, vegetables, cereals and natural juices - all delivered straight to your doorstep.</p>
      <div className="heroBtn">
        <button className="shopBtn">Shop Now</button>
        <button className="dealsBtn">View Deals</button>
      </div>
    </div>
  </div>
</>
	)
}

export default Hero;