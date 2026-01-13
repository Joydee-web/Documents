import Gptlogo from "./assets/Gptlogo.png";
import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";

const Footer = () => {
    return(
                <footer className="footer">
                    <div className="footer-container">
                        <hr/>
                        <div className="footer-content">
                                <img src={Gptlogo}/> 
                                 
                            <div className="footer-links">
                               <div className="footer-col">
                                 <h4 className="footer-title">Company</h4>
                                 <a href="#">About Us</a>
                                 <a href="#">Our Services</a>
                                 <a href="#">leadership</a>
                                 <a href="#">Contact Us</a>
                                 <a href="#" className="green">Terms & Conditions</a>
                               </div>
                               <div className="footer-col right">
                                 <a href="#">Privacy Policy</a>
                                 <a href="#">  <FaLinkedinIn />LinkedIn</a>
                                 <a href="#"> <FaInstagram />Instagram</a>
                                 <a href="#"> <FaFacebookF />Facebook</a>
                               </div>       
                            </div>
                        </div>
                            <div className="footer-bottom">
                               © 2026 OO&CO. All rights reserved.
                            </div>
                    </div>
                </footer>
    );
};
export default Footer;