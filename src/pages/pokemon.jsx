
import React, { useEffect, useState } from "react";
import {useParams } from "react-router-dom";
import Stats from "../components/Stats";

const Pokemon = () => {
    const { pokemon } = useParams();

    const [pokemonData, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
    async function fetchPokemons() {
        try {
            setLoading(true);
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
            if (!res.ok) 
                    throw new Error(`Error: ${res.status}`);
            const data = await res.json();
            setPokemon(data);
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
        
        <Stats pokemon={pokemonData}/>
        
    );
};

export default Pokemon;