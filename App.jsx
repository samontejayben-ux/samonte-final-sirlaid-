import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Menu from "./components/Menu";
import Home from "./pages/Home";
import Customer from "./pages/Customer/";
import Order from "./pages/Order";
import OrderItem from "./pages/OrderItem";
import Product from "./pages/Product";
import Vendor from "./pages/Vendor";

const App = () => {
  return (
    <div className="App-content">
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/customer" element={<Customer />} />
          <Route path="/order" element={<Order />} />
          <Route path="/orderitem" element={<OrderItem />} />
          <Route path="/product" element={<Product />} />
          <Route path="/vendor" element={<Vendor />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
