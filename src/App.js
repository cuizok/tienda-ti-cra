import React, { useState } from "react";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css"; // estilos personalizados opcionales

/* ---------------- PRODUCTOS ---------------- */
const PRODUCTS = [
  { id: 1, title: "Laptop Gamer", price: 25000, url: "https://ss628.liverpool.com.mx/xl/1155050710.jpg" },
  { id: 2, title: "Teclado Mecánico RGB", price: 1200, url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpMDLxJ9KH33NUOuFzPNlXxd8O-a17CSWKzw&s" },
  { id: 3, title: "Monitor 27''", price: 4800, url: "https://ss628.liverpool.com.mx/xl/1141187135.jpg" },
  { id: 4, title: "Mouse Gamer", price: 850, url: "https://http2.mlstatic.com/D_NQ_NP_860341-MLA74153714505_012024-O.webp" }
];

/* ---------------- COMPONENTES ---------------- */
function Header() {
  return (
    <header className="hero text-center mb-4">
      <div className="container">
        <h1 className="display-5">🖥️ Tienda TI</h1>
        <p className="lead">Componentes, laptops y periféricos al mejor precio</p>
        <small className="small-muted">Fecha: {new Date().toLocaleDateString()}</small>
      </div>
    </header>
  );
}

function Gallery({ items, onAdd }) {
  const [term, setTerm] = useState("");
  const filtered = items.filter(p => p.title.toLowerCase().includes(term.toLowerCase()));

  return (
    <section className="container mb-4">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h2>Catálogo</h2>
        <input
          className="form-control w-50"
          placeholder="Buscar producto..."
          value={term}
          onChange={e => setTerm(e.target.value)}
        />
      </div>

      <div className="row">
        {filtered.length === 0 ? (
          <p className="text-muted">No se encontraron productos para "{term}"</p>
        ) : (
          filtered.map(p => (
            <div className="col-md-3" key={p.id}>
              <div className="card mb-3 shadow-sm">
                <img src={p.url} className="card-img-top" alt={p.title} />
                <div className="card-body text-center">
                  <h5 className="card-title">{p.title}</h5>
                  <p className="fw-bold">${p.price.toLocaleString()}</p>
                  <button className="btn btn-sm btn-primary" onClick={() => onAdd(p)}>
                    Agregar al carrito
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

function Cart({ items, onBuy, onClear }) {
  const total = items.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="card p-3 mb-4">
      <h3>🛒 Carrito</h3>
      {items.length === 0 ? (
        <p className="text-muted">No hay productos en el carrito</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {items.map((p, idx) => (
              <li key={idx} className="list-group-item d-flex justify-content-between">
                <span>{p.title}</span>
                <span>${p.price.toLocaleString()}</span>
              </li>
            ))}
          </ul>
          <h5>Total: ${total.toLocaleString()}</h5>
          <div className="btn-group mt-2">
            <button className="btn btn-success" onClick={onBuy}>Comprar</button>
            <button className="btn btn-outline-danger" onClick={onClear}>Vaciar</button>
          </div>
        </>
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-dark text-white text-center p-3 mt-4">
      <p>&copy; 2025 Tienda TI - Todos los derechos reservados</p>
    </footer>
  );
}

/* ---------------- APP ---------------- */
function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => setCart(prev => [...prev, product]);
  const clearCart = () => setCart([]);
  const buy = () => {
    Swal.fire({
      icon: "success",
      title: "¡Compra exitosa!",
      text: "Tu pedido ha sido registrado correctamente."
    });
    setCart([]);
  };

  return (
    <div>
      <Header />
      <main className="container">
        <div className="row">
          <div className="col-lg-8">
            <Gallery items={PRODUCTS} onAdd={addToCart} />
          </div>
          <div className="col-lg-4">
            <Cart items={cart} onBuy={buy} onClear={clearCart} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
