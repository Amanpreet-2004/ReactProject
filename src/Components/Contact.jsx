import React from "react";
import "../App.css";

const Contact = () => {
    return(
        <div className="contact">

<div className="Form-section">
 <h1>Book A Table</h1>
<form>
<input type="text" placeholder="Your name" /><br />
<input type="email" placeholder="Your email" /><br />
<input type="text" placeholder="Phone Number" /><br />
<select name="persons" id="p1">
    <option value="1 person">How many persons?</option>
    <option value="2 persons">1</option>
    <option value="3 persons">2</option>
    <option value="4 persons">3</option>
    <option value="5 persons">4</option>
</select><br />
<input type="date" placeholder="dd----yyyy" /><br />
<button className="btn3">BOOK NOW</button>

</form>
 
</div>
<div className="Map">
<iframe
  src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d13718.490447477601!2d76.67453745335577!3d30.729008144879195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1spizza%20hut!5e0!3m2!1sen!2sin!4v1766655517705!5m2!1sen!2sin"
  width="100%"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>

</div>
        </div>


    )
}
export default Contact;