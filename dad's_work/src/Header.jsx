import React from "react"
import Gptlogo from "./assets/Gptlogo.png";


function Header(){
    return(
        <>
            <div className="logo">
                <img src={Gptlogo}/>
                    <nav>
                        <a href="#about">About Us</a>
                        <a href="#services">Our Services</a>
                        <a href="#leadership">Leadership</a>
                        <a href="#contact">Contact Us</a>
                    </nav>
            </div>
        </>
    )
}

export default Header