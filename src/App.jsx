import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {BrowserRouter, Route, Routes} from "react-router";
import Login from "./login/Login.jsx";
import Home from "./pages/home/Home.jsx";

function App() {

  return (
      <BrowserRouter>
          <Routes>
              <Route path="/home" element={<Home />} />
          </Routes>
      </BrowserRouter>
  )
}

export default App
