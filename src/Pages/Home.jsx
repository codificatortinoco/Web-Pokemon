import { useEffect, useState } from 'react';
import PokeCard from '../Components/PokeCard.jsx';
import { getPokes } from '../Components/Crud.jsx';
import './Home.css';

export default function Home() {
  const [list, setList] = useState([]);

  useEffect(() => {
    getPokes(setList);
  }, []);

  return (
    <div className="home-container">
      <h1>Pokédex</h1>
      <h2>Primeros 20 Pokémon</h2>
      <div className="pokemon-grid">
        {list.map((p) => (
          <PokeCard key={p.name} name={p.name} url={p.url} />
        ))}
      </div>
    </div>
  );
}
