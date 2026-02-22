// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Produto from './pages/Produto';
import Fornecedor from './pages/Fornecedor'; 
import Associacao from './pages/Associacao';

function App() {
  return (
    <Router>
      <div>
        {/* Menu de Navegação */}
        <nav style={{ background: '#333', padding: '15px' }}>
          <Link to="/" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>Produtos</Link>
          <Link to="/fornecedores" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>Fornecedores</Link>
          <Link to="/associacao" style={{ color: 'white', textDecoration: 'none' }}>Associações</Link>
        </nav>

        {/* Configuração das Rotas (Telas) */}
        <Routes>
          <Route path="/" element={<Produto />} />
          {/* Deixaremos as outras rotas prontas para os próximos passos */}
          <Route path="/fornecedores" element={<Fornecedor />} />
          <Route path="/associacao" element={<Associacao />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
