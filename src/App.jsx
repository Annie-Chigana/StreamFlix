import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./pages/Home";
import Navbar from "./components/Navbar";

export default function App() {
  return (
   <BrowserRouter>
     <Navbar />
     <div className='pt-20'>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      </div>
   </BrowserRouter>
  );
}

