import './Footer.css';
import { Linkedin, Twitter, Instagram, Facebook , X} from 'lucide-react';
function Footer() {

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Info */}
        <div className="footer-brand">
          <h2 className="footer-logo">
            <span className="logo-highlight">Go</span>Job
          </h2>
          <p className="footer-text">
            Helping professionals and freshers find the right job and grow their careers.
          </p>

          {/* Social Icons */}
          <div className="social-icons">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><Linkedin size={24} /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={24} /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><Twitter size={24} /></a>
          </div>
        </div>

        {/* Footer Links */}
        <div className="footer-links">
          <div className="footer-column">
            <h4>Company</h4>
            <a href="/about">About</a>
            <a href="/careers">Careers</a>
            <a href="/blog">Blog</a>
          </div>
          <div className="footer-column">
            <h4>Resources</h4>
            <a href="/help">Help Center</a>
            <a href="/community">Community</a>
            <a href="/guides">Guides</a>
          </div>
          <div className="footer-column">
            <h4>Legal</h4>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Use</a>
          </div>
        </div>
            <div className="newsletter-section">
                <h4>Subscribe to our newsletter</h4>
                <div className="subscribe-form">
                    <input type="email" placeholder="Enter your email" />
                    <button type="submit">Subscribe</button>
                </div>
            </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} GoJob. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;


// import React from 'react';
// import './Footer.css';
// import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram, X } from 'lucide-react'; // Added MapPin for address, and adjusted social icons

// function Footer() {
//     return (
//         <footer className="footer">
//             <div className="footer-container">
//                 {/* Top Section */}
//                 <div className="footer-top-grid">
//                     {/* Brand Info & Contact */}
//                     <div className="footer-brand-contact">
//                         {/* Assuming you have a JobZup logo image, otherwise use text */}
//                         <div className="footer-logo-jobzup">
//                              {/* Replace with actual path to JobZup logo image */}
//                             <img src="/path/to/your/JobZup-logo.png" alt="JobZup Logo" />
//                             {/* If no image, use this text version: */}
//                             {/* <h2 className="logo-text">JobZup</h2> */}
//                         </div>
//                         <p className="footer-description">
//                             Explore our comprehensive range of career opportunities.
//                         </p>
//                         <div className="contact-info">
//                             <p><Mail size={16} /> example@gmail.com</p>
//                             <p><Phone size={16} /> +44 (0) 161808123</p>
//                             <p><MapPin size={16} /> Chicago HQ Estica<br/>Cop.Macomb, MI 48042</p>
//                         </div>
//                     </div>

//                     {/* Pages Column */}
//                     <div className="footer-column">
//                         <h4>Pages</h4>
//                         <ul>
//                             <li><a href="/">Home</a></li>
//                             <li><a href="/about">About</a></li>
//                             <li><a href="/jobs">Jobs List</a></li>
//                             <li><a href="/Addjob">Post a Job</a></li>
//                             <li><a href="/blog">Blog</a></li>
//                         </ul>
//                     </div>

//                     {/* Utility Pages Column */}
//                     <div className="footer-column">
//                         <h4>Utility Pages</h4>
//                         <ul>
//                             <li><a href="/pricing">Pricing</a></li>
//                             <li><a href="/companies">Companies</a></li>
//                             <li><a href="/contact">Contact</a></li>
//                             <li><a href="/terms">Terms</a></li>
//                         </ul>
//                     </div>


//                 </div>
//             </div>

  
//         </footer>
//     );
// }

// export default Footer;