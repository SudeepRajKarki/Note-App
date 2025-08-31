import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import HomePage from './Pages/HomePage';
import Createnote from './Pages/createnote';
import Notedetail from './Pages/notedetail';

const App = () => {
  return (

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="create" element={<Createnote />} />
        <Route path="/details" element={<Notedetail />} />
      </Routes>
  );
};

export default App;