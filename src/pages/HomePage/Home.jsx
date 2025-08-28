import React, { useState, useEffect } from 'react';
import Navbar from '/src/components/Navbar/Navbar.jsx';
import './HomePage.css';
import Hero from "../Hero/Hero";

// (products array here...)
const products = [
  {
    id: 1,
    category: "Fruits",
    details: "Discover seasonal and exotic fruits",
    images: [
      "/Categories/freshFruits.jpg",
      "/Featured/Apples.jpeg",
      "/Featured/Berries.jpeg",
    ],
  },
  {
    id: 2,
    category: "Vegetables",
    details:"Farm-fresh vegetables delivered to you",
    images: [
      "/Categories/Vegetables.jpg",
      "/Featured/Broccoli.jpeg",
      "/Featured/cabbage.jpeg",
    ],
  },
  {
    id: 3,
    category: "Cereals and grains",
    details:"Wholesome grains and cereals",
    images: [
      "/Categories/Cereals.jpg",
      "/Featured/Peas.jpeg",
      "/Featured/Maize.jpeg",
    ],
  }
];


const ProductGrid = () => {
  return (
    <div className="product-grid-container">
      <h2 className="section-title">Featured Products</h2>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

// ProductCard handles slideshow for each product
const ProductCard = ({ product }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % product.images.length);
    }, 4000); // show each image for 4s
    return () => clearInterval(interval);
  }, [product.images.length]);

  return (
    <div className="product-card">
      <div className="product-image slideshow">
        {product.images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={product.category}
            className={`slide ${idx === currentIndex ? "active" : ""}`}
          />
        ))}
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <p className="product-details">{product.details}</p>
      </div>
    </div>
  );
};


// Home component
function Home() {
  return (
    <>
      <div className="home">
        <header>
          <Navbar/>
        </header>
        <Hero/>
        <ProductGrid />
      </div>
    </>
  );
}

export default Home;



// import React from 'react';
// import Navbar from '/src/components/Navbar/Navbar.jsx';
// import './HomePage.css';
// import Hero from "../Hero/Hero";


// // Define products array outside of any component so it can be used in multiple places
// const products = [
//   {
//     id: 1,
//     category: "Fruits",
//     details: "Discover seasonal and exotic fruits",
//     image: "/Categories/freshFruits.jpg",
//   },
//   {
//     id: 2,
//     category: "Vegetables",
//     details:"Farm-fresh vegetables delivered to you",
//     image: "/Categories/Vegetables.jpg",
//   },
//   {
//     id: 3,
//     category: "Cereals and grains",
//     details:"Wholesome grains and cereals",
//     image: "/Categories/Cereals.jpg",
    
//   }
// ];

// // ProductGrid component
// const ProductGrid = () => {
//   return (
//     <div className="product-grid-container">
//       <h2 className="section-title">Featured Products</h2>
//       <div className="product-grid">
//         {products.map(product => (
//           <div key={product.id} className="product-card">
//             <div className="product-image">
//               <img src={product.image} />
//             </div>
//             <div className="product-info">
//               <p className="product-category">{product.category}</p>
//               <p className="product-details">{product.details}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// // Home component
// function Home() {
//   return (
//     <>
//       <div className="home">
//         <header>
//           <Navbar/>
//         </header>
//         <Hero/>
//         <ProductGrid /> {/* Use the ProductGrid component here */}
//       </div>
//     </>
//   );
// }

// export default Home;