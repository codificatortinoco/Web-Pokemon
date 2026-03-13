import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPokemon } from '../Components/Crud.jsx';
import './PokeDetails.css';

export default function PokeDetails() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    const loadPokemonDetails = () => {
      fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        .then((response) => response.json())
        .then((pokemonData) => setPokemon(pokemonData));
    };
    loadPokemonDetails();
  }, [id]);

  if (!pokemon) return null;

  return (
    <div className="details-container">
      <Link to="/" className="back-link">
        ← Volver
      </Link>
      <h1 className="details-name">{pokemon.name}</h1>
      <img
        src={pokemon.sprites?.front_default || ''}
        alt={pokemon.name}
        className="details-img"
      />
      <div className="details-info">
        <div className="info-item">
          <span className="info-label">Nombre</span>
          <span className="info-value">{pokemon.name}</span>
        </div>
        <div className="info-item">
          <span className="info-label">ID</span>
          <span className="info-value">{pokemon.id}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Altura</span>
          <span className="info-value">{pokemon.height}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Peso</span>
          <span className="info-value">{pokemon.weight}</span>
        </div>
      </div>
    </div>
  );
}
