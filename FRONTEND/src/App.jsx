import React from 'react';
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from "react-hot-toast";
import Home from './Pages/Home';
import NotFound from './Pages/NotFound';
import Success from './Pages/Success';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />             {/* Home page */}
        <Route path="/success" element={<Success />} />   {/* Success page */}
        <Route path="*" element={<NotFound />} />        {/* 404 page */}
      </Routes>
      <Toaster />
    </Router>
  );
};

export default App;
