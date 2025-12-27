import React,{useEffect} from "react";
import "../App.css";

const Menu = () => {

useEffect(() => {
  AOS.init({
    duration: 700,   
    once: true        
  });
}, []);

  return (
    <>
      <div className="menu-section">
        <h1>Our Menu</h1>
        <ul>
          <li>All</li>
          <li>Burger</li>
          <li>Pizza</li>
          <li>Pasta</li>
          <li>Fries</li>
        </ul>

        <div className="cart">
          <div className="cart1" data-aos="flip-left">
            <div className="Image">
              <img
                src="https://freepngimg.com/thumb/pizza/19-pizza-png-image.png"
                alt=""
              />
            </div>
            <h3>Delicious Pizza</h3>
            <p>
              Delicious Pizza is made with a crispy golden crust, rich tangy
              sauce, and generous layers of fresh, gooey cheese. One bite is
              never enough—our pizza is crafted to satisfy every craving.
            </p>
            <div className="price-cart">
              <p>$20</p>
              <img
                src="https://cdn-icons-png.flaticon.com/128/1170/1170576.png"
                alt="cart"
                style={{ height: "40px", width: "40px" }}
              />
            </div>
          </div>
          <div className="cart1"  data-aos="flip-right">
            <div className="Image1">
              <img
                src="https://png.pngtree.com/png-vector/20250115/ourmid/pngtree-veggie-burger-isolated-on-transparent-background-png-image_15203567.png"
                alt=""
              />
            </div>
            <h3>Delicious Burger</h3>
            <p>
              Delicious Burger is made with a juicy, perfectly grilled patty,
              fresh crispy veggies, and soft toasted buns. Loaded with rich
              flavors and premium ingredients, every bite is satisfying,
              flavorful, and unforgettable.
            </p>
            <div className="price-cart">
              <p>$18</p>
              <img
                src="https://cdn-icons-png.flaticon.com/128/1170/1170576.png"
                alt="cart"
                style={{ height: "40px", width: "40px" }}
              />
            </div>
          </div>
          <div className="cart1"  data-aos="flip-up">
            <div className="Image2">
              <img
                src="https://static.vecteezy.com/system/resources/previews/027/144/753/original/penne-pasta-with-tomato-sauce-parmesan-cheese-and-basil-on-transparent-background-png.png"
                alt=""
              />
            </div>
            <h3>Delicious Pasta</h3>
            <p>
              Delicious Pasta is cooked to perfection and tossed in rich, creamy
              sauce with fresh herbs and flavorful ingredients. Every bite is
              smooth, comforting, and full of mouth-watering taste.
            </p>
            <div className="price-cart">
              <p>$19</p>
              <img
                src="https://cdn-icons-png.flaticon.com/128/1170/1170576.png"
                alt="cart"
                style={{ height: "40px", width: "40px" }}
              />
            </div>
          </div>
        </div>
        {/* next */}
        <div className="cart">
          <div className="cart1" data-aos="flip-down">
            <div className="Image">
              <img
                src="http://pngimg.com/uploads/fries/fries_PNG97888.png"
                alt=""
              />
            </div>
            <h3>French Fries</h3>
            <p>
              Our French Fries are freshly cut and fried to golden perfection,
              delivering the perfect balance of crispiness and softness in every
              bite. Lightly seasoned and served hot, they make the perfect side
              dish.
            </p>
            <div className="price-cart">
              <p>$15</p>
              <img
                src="https://cdn-icons-png.flaticon.com/128/1170/1170576.png"
                alt="cart"
                style={{ height: "40px", width: "40px" }}
              />
            </div>
          </div>
          <div className="cart1" data-aos="zoom-in">
            <div className="Image1">
              <img
                src="https://static.vecteezy.com/system/resources/previews/045/383/391/original/a-cheesy-delicious-pizza-with-tasty-pepperoni-on-a-transparent-background-png.png"
                alt=""
              />
            </div>
            <h3>Delicious Pizza</h3>
            <p>
              Delicious Pizza is made with a crispy golden crust, rich tangy
              sauce, and generous layers of fresh, gooey cheese. One bite is
              never enough—our pizza is crafted to satisfy every craving.
            </p>
            <div className="price-cart">
              <p>$19</p>
              <img
                src="https://cdn-icons-png.flaticon.com/128/1170/1170576.png"
                alt="cart"
                style={{ height: "40px", width: "40px" }}
              />
            </div>
          </div>
          <div className="cart1" data-aos="zoom-in-up">
            <div className="Image2">
              <img
                src="https://static.vecteezy.com/system/resources/thumbnails/046/805/345/small_2x/fastfood-hamburger-isolated-png.png"
                alt=""
              />
            </div>
            <h3>Tasty Burger</h3>
            <p>Delicious Burger is made with a juicy, perfectly grilled patty,
              fresh crispy veggies, and soft toasted buns. Loaded with rich
              flavors and premium ingredients, every bite is satisfying,
              flavorful, and unforgettable.</p>
            <div className="price-cart">
              <p>$18</p>
              <img
                src="https://cdn-icons-png.flaticon.com/128/1170/1170576.png"
                alt="cart"
                style={{ height: "40px", width: "40px" }}
              />
            </div>
          </div>
        </div>

        {/* next */}
<div className="cart">
          <div className="cart1" data-aos = "fade-up-right">
            <div className="Image">
              <img
                src="https://static.vecteezy.com/system/resources/previews/034/763/599/large_2x/ai-generated-pasta-with-tomato-sauce-in-a-bowl-free-png.png"
                alt=""
              />
            </div>
            <h3>Tasty Pasta</h3>
            <p>
Delicious Pasta is cooked to perfection and tossed in rich, creamy
              sauce with fresh herbs and flavorful ingredients. Every bite is
              smooth, comforting, and full of mouth-watering taste.
            </p>
            <div className="price-cart">
              <p>$17</p>
              <img
                src="https://cdn-icons-png.flaticon.com/128/1170/1170576.png"
                alt="cart"
                style={{ height: "40px", width: "40px" }}
              />
            </div>
          </div>
          <div className="cart1"data-aos = "fade-up-left" >
            <div className="Image1">
              <img
                src="https://www.pngplay.com/wp-content/uploads/15/French-Fries-PNG-Photos.png"
                alt=""
              />
            </div>
            <h3>French Fries</h3>
            <p>
                Our French Fries are freshly cut and fried to golden perfection,
              delivering the perfect balance of crispiness and softness in every
              bite. Lightly seasoned and served hot, they make the perfect side
              dish.
            </p>
            <div className="price-cart">
              <p>$16</p>
              <img
                src="https://cdn-icons-png.flaticon.com/128/1170/1170576.png"
                alt="cart"
                style={{ height: "40px", width: "40px" }}
              />
            </div>
          </div>
          <div className="cart1" data-aos="flip-left" >
            <div className="Image2">
              <img
                src="https://clipart-library.com/new_gallery/452976_cheese-pizza-png.png"
                alt=""
              />
            </div>
            <h3>Delecious Pizza</h3>
            <p>
                Delicious Pizza is made with a crispy golden crust, rich tangy
              sauce, and generous layers of fresh, gooey cheese. One bite is
              never enough—our pizza is crafted to satisfy every craving. 
            </p>
            <div className="price-cart">
              <p>$22</p>
              <img
                src="https://cdn-icons-png.flaticon.com/128/1170/1170576.png"
                alt="cart"
                style={{ height: "40px", width: "40px" }}
              />
            </div>
          </div>
        </div>
<button className="btn2">View more</button>
      </div>
    </>
  );
};
export default Menu;
