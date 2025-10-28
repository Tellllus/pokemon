import React from "react";

const Card = ({ data }) => {  
  const imgUrl = `https://img.pokemondb.net/artwork/${data.name}.jpg`;
  return (
    <div className="card">
      <img src={imgUrl} alt="pokemon" />
        <h4 className="name">
          {data.name}
        </h4>
      </div>
  );
};

export default Card;