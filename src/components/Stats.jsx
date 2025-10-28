import React from "react";
import "../css/Stats.css";
import { Link } from "react-router-dom";

const Stats = ({pokemon}) => {  
    
  const imgUrl = `https://img.pokemondb.net/artwork/${pokemon.name}.jpg`;
  return (
    <div className="pokemon-details">
        
    <h1>{pokemon.name}</h1>
      <img src={imgUrl} alt={pokemon.name} />
      <p>Height: {(pokemon.height / 10).toFixed(1)} m</p>
      <p>Weight: {(pokemon.weight /10).toFixed(1)} kg</p>
      
      <p className="cap">Types: {pokemon.types.map((t) => t.type.name).join(", ")}</p>
      <p className="cap">Abilities: {pokemon.abilities.map((a) => a.ability.name).join(", ")}</p>
      
      <Link to={"/"} key={pokemon.name}>
        <button className="button-60 ">Back to Pokedex</button>
      </Link>
      
      </div>    

      
  );
};

export default Stats;