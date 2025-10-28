import React, { useEffect, useState } from "react";

import Feed from "../components/Feed";
import Header from "../components/Header"

const Pokedex  = () => {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPokemons() {
      try {
        setLoading(true);
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=51");
        if (!res.ok) 
            throw new Error(`Error: ${res.status}`);
        const data = await res.json();
        setPokemons(data.results);
      }     
       catch (err) {
            setError(err.message);
      } finally {
            setLoading(false);
      }
    }

    fetchPokemons();
    }, []);

  if (loading) return <p>Loading Pokémon...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <><Header />
    <Feed pokemons={pokemons} /></>
  );
  
}

export default Pokedex;