import React from "react";
import Logo from "../assets/pokemonLogo.png"

const Header = () => {
    //const imgPath = "../assets/pokemon-seeklogo.png"
    return(
        <img src={Logo} alt="Pokedex" height="100"  style={{ display: "block", margin: "0 auto" }}/>
    
    );
}

export default Header;