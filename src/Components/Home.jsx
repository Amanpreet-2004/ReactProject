// import React from "react";
// import { Link } from "react-router-dom";
// import "../App.css";

// const Home = () => {
//   return (
//     <>
//       <div className="bgimg">
//         <nav className="navbar">
//           <h2 className="logo">Feane</h2>

//           <ul className="nav-links">
//             <li><Link to="/">Home</Link></li>
           
//           <li><Link to="/about">About</Link></li>

//             <li><Link to="/about">Menu</Link></li>
//             <li><Link to="/about">Book Table</Link></li>
//           </ul>

//           <div className="nav-actions">
//             <img src="https://cdn-icons-png.flaticon.com/128/12497/12497297.png" />
//             <img src="https://cdn-icons-png.flaticon.com/128/1170/1170576.png" />
//             <img src="https://cdn-icons-png.flaticon.com/128/595/595080.png" />
//             <button>Order Online</button>
//           </div>
//         </nav>
//         <div className="hero">
//           <h2 className="text">Fast Food Restuarant</h2>
//           <p>
//             Welcome to Feane Fast Food Restaurant, where taste meets <br />
//             quality. We serve fresh, delicious, and mouth-watering fast <br />
//             food made with love. From juicy burgers to crispy fries, every
//             <br /> bite is full of flavor. Order online or visit us for a quick
//             <br />
//             and satisfying meal.
//           </p>

//           <button className="btn1">Order Now</button>
//         </div>
//       </div>
//     </>
//   );
// };
// export default Home;


import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

const Home = () => {
  return (
    <div className="bgimg">
      <nav className="navbar">
        <h2 className="logo">Feane</h2>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/menu">Menu</Link></li>
          <li><Link to="/contact">Book Table</Link></li>
        </ul>

        <div className="nav-actions">
          <img src="https://cdn-icons-png.flaticon.com/128/12497/12497297.png" alt="user" />
          <img src="https://cdn-icons-png.flaticon.com/128/1170/1170576.png" alt="cart" />
          <img src="https://cdn-icons-png.flaticon.com/128/595/595080.png" alt="search" />
          <button>Order Online</button>
        </div>
      </nav>

      <div className="hero">
        <h2 className="text">Fast Food Restaurant</h2>
        <p>
          Welcome to Feane Fast Food Restaurant, where taste meets quality.
          We serve fresh and delicious food made with love.
        </p>

        <Link to="/menu">
          <button className="btn1">Order Now</button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
