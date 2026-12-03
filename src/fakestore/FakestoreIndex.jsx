import { BrowserRouter, Route, Routes } from "react-router-dom";
import FakestoreHome from "./FakestoreHome";
import FakestoreProducts from "./FakestoreProducts";
import FakestoreDetails from "./FakestoreDetails";

const FakestoreIndex = () => {
  return (
    <div className="container-fluid">
      <BrowserRouter>
        <header className="bg-dark text-white text-center">
          <span className="bi bi-bag">Shopping</span>
        </header>
        <section>
          <Routes>
            <Route path="/" element={<FakestoreHome />} />
            <Route path="/products/:category" element={<FakestoreProducts />} />
            <Route path="/details/:id" element={<FakestoreDetails />} />
          </Routes>
        </section>
      </BrowserRouter>
    </div>
  );
};

export default FakestoreIndex;
