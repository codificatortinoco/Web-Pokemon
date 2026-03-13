import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home.jsx';
import PokeDetails from './Pages/PokeDetails.jsx';
import './App.css';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pokemon" element={<Home />} />
      <Route path="/pokemon/:id" element={<PokeDetails />} />
    </Routes>
  );
};

export default App;
