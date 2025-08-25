import { useState } from "react";
import iconHamburguesa from "./assets/hamburguesa.svg";
import iconCerrar from "./assets/cerrar.svg";
import "./App.css";

export default function App() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <div>
    <nav>
      <h1 className="logo">Mi App</h1>

      <ul className="main-links">
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Sobre Nosotros</a></li>
        <li><a href="#">Contacto</a></li>
      </ul>

      {/* Ícono hamburguesa SIEMPRE a la derecha */}
      <div 
        className={`menu-icon ${menuAbierto ? "open" : ""}`} 
        onClick={() => setMenuAbierto(!menuAbierto)}
      >
        <img 
          src={menuAbierto ? iconCerrar : iconHamburguesa} 
          alt="menu" 
          width="24" 
        />
      </div>

      <ul className={`mobile-links ${menuAbierto ? "activo" : ""}`}>
        <li><a href="#">Precios</a></li>
        <li><a href="#">Categoría</a></li>
        <li><a href="#">Tendencias</a></li>
      </ul> 
      </nav>
      <h1>Hola Bienvenido a mi nueva app</h1>
    </div>

    
  );
}
