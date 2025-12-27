import React from "react";
import "../App.css";

const Footer =()=>{
    return(
       <>
       <div className="Footer-section">
        <div className="one">
            <h3>Contact Us</h3>
            <address>
                1234 Street Name,<br />
                City, State, 12345<br />
                Phone: (123) 456-7890<br />

            </address>
        </div>
<div className="two">
    <h3>Feane</h3>
    <p>Feane is a modern fast-food restaurant<br /> known for  its delicious taste, fresh<br /> ingredients, and quick service. We<br /> specialize in juicy burgers, crispy fries,<br /> and flavorful meals prepared with <br />care to  satisfy every craving.</p>
</div>
<div className="three">
    <h3>Opening Hours</h3>
    <p>Everyday</p><br />
    <p>10:00Am-10:00Pm</p>
</div>
       </div>
       <div className="social">
        <h3>Follow us</h3>
      <a href="https://www.facebook.com/login.php/"><img src="https://cdn-icons-png.flaticon.com/128/6507/6507151.png" alt="facebook" /></a>
    <a href="https://www.instagram.com/"><img src="https://cdn-icons-png.flaticon.com/128/15707/15707749.png" alt="insta" /></a>
   <a href="https://students.linkedin.com/en-in"><img src="https://cdn-icons-png.flaticon.com/128/220/220586.png" alt="linked" /></a>
    <a href="https://support.google.com/mail/answer/56256?hl=en"><img src="https://cdn-icons-png.flaticon.com/128/873/873388.png" alt="email" /></a>
    
       </div>
       </>
    )
}
export default Footer;