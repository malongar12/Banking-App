import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from './components/Navbar';
import Header from './components/Header';

function App() {
  return (
    <>
    <BrowserRouter>
      <Navbar/>
      <Header/>
    
    
    </BrowserRouter>
    
    
    </>
    
  );
}

export default App;
