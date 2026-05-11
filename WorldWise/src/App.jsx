import { BrowserRouter, Route, Routes } from "react-router-dom";
import Products from "../Pages/Products";
import Pricing from "../Pages/Pricing";
import Homepage from "../Pages/Homepage";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="product" element={<Homepage />} />
        <Route path="product" element={<Products />} />
        <Route path="product" element={<Pricing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
