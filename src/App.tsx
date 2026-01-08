import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import Ponto1 from './pages/Ponto1';
import Ponto2 from './pages/Ponto2';
import Ponto3 from './pages/Ponto3';
import Ponto4 from './pages/Ponto4';
import Ponto5 from './pages/Ponto5';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/ponto1" element={<Ponto1 />} />
        <Route path="/ponto2" element={<Ponto2 />} />
        <Route path="/ponto3" element={<Ponto3 />} />
        <Route path="/ponto4" element={<Ponto4 />} />
        <Route path="/ponto5" element={<Ponto5 />} />
      </Routes>
    </Router>
  );
}

export default App;