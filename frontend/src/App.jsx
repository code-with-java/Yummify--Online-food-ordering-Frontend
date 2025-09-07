import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Admin from "./Pages/Admin";
import Dishs from "./Pages/DishAdmin";
import Resturants from "./Pages/ResturantAdmin";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/dishs" element={<Dishs />} />
        <Route path="/resturants" element={<Resturants />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
