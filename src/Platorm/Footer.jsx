import React from 'react'

const Footer = () => {
  return (
    <div className="footersection">
        <p>&copy; 2024 Learning Platform. All rights reserved.</p>
    <div>
        <ul>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Contact Us</li>
        </ul>
        <div className="socialmedia">
            <span>Follow us:</span>
            <i className="fab fa-facebook-f"></i>
            <i className="fab fa-twitter"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-linkedin-in"></i>
            <i className="fab fa-github"></i> 
        </div>
        <div className="newsletter">
            <span>Subscribe to our newsletter:</span>
            <input type="email" placeholder='Enter your email' />
            <button>Subscribe</button>  
        </div>
    </div>

      
    </div>
  )
}

export default Footer
