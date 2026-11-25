
import './App.css'
import {BrowserRouter, Route, Routes} from "react-router";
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
