import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Products from "./Components/Products";
import Footer from "./Components/Footer";
import Features from "./Components/Features";
import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import InicioSesion from "./pages/InicioSesion";
import RegistrarClientes from "./pages/RegistrarClientes";
import RegistrarProducto from "./pages/RegistrarProducto";
import RegistrarPedido from "./pages/RegistrarPedido";
import ActualizarStock from "./pages/ActualizarStock";
import HistorialPedidos from "./pages/HistorialPedidos";
import Inventario from "./pages/Inventario";
import Diagnostico from "./Components/Diagnostico"; // Temporal

function App() {
  return (

    <BrowserRouter>
    <div className="bg-gray-100 min-h-screen font-sans">
      <Navbar />
      <Routes>
        {/*Pagina Principal*/}
        <Route path="/" element={
        <>
        <Hero/>
        <Features/>
        <Products/>
        <Footer/>
        <Diagnostico/>  {/* Temporal */}
        </>
        }/>


        <Route path="/Login" element={<InicioSesion />} />
        <Route path="/registrar-cliente" element={<RegistrarClientes />} />
        <Route path="/registrar-producto" element={<RegistrarProducto />} />
        <Route path="/registrar-pedido" element={<RegistrarPedido />} />
        <Route path="/actualizar-stock" element={<ActualizarStock />} />
        <Route path="/inventario" element={<Inventario />} />
        <Route path="/historial" element={<HistorialPedidos />} />
      </Routes>

    </div>
    </BrowserRouter>
  );
}

export default App;
