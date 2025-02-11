import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PageContent from './Components/PageContent';
import Navigation from './Components/Navigation/Navigation';
import Footer from './Components/Footer/Footer'
import './styles/global.css';

const App = () => {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <Routes>
          <Route path="/" element={<PageContent />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
