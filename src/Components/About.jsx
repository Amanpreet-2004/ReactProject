import React from "react";
import "../App.css";

const About = ()=>{
    return(
         <>
          <div className="Offers">
            <div className="off1">
                <img src="https://tse2.mm.bing.net/th/id/OIP.VFZPQNKwQuLi-NhNLcIHgQHaHa?pid=Api&P=0&h=180" alt="burger" />
                <div className="t1">
                <h3>Tasty Thursdays</h3>
                <h3><span>20%</span> off</h3>
                <button>Order now</button>
            </div></div>
            <div className="off2">
<img src="https://img.freepik.com/premium-photo/slice-pizza-high-resolution_599292-891.jpg" alt="pizza" />
<div className="t2">
<h3>Pizza Days</h3>
                <h3><span>15%</span> off</h3>
                <button>Order now</button>
            </div>
</div>
          </div>


          <br /><br /><br /><br />

        <div className="about-section">
            
            <div className="About">
                <div className="Aimg">
                    <img src="https://www.freepnglogos.com/uploads/burger-png/burger-png-png-images-yellow-images-12.png" alt="Img1"/>

                </div>
                <div className="Text">
                 Feane Fast Food Restaurant is dedicated to serving fresh, flavorful, and high-quality fast food made with care. Our menu features juicy burgers, crispy fries, and delicious meals crafted from the finest ingredients. We believe in great taste, quick service, and creating a welcoming place for everyone to enjoy a satisfying meal.
                </div>
            </div>
         </div>
         </>
    )
}

export default About;