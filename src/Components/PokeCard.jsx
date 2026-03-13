import { Link } from 'react-router-dom';
import './PokeCard.css';

export default function PokeCard({ name, url }) {
  const id = url.split('/').at(-2);
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <Link to={`/pokemon/${id}`} className="pokemon-card">
      <img src={imageUrl} alt={name} />
      <div className="pokemon-name">{name}</div>
      <div className="pokemon-id">ID: {id}</div>
    </Link>
  );
}
