import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Home from './pages/Home';
import Booking from './pages/Booking';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header>
        <h2>Укрзалізниця: Квитки</h2>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/booking/:trainId" element={<Booking/>} />
        </Routes>
      </main>

      
      <ToastContainer position="bottom-right"/>
    </div>
  );
}

export default App;