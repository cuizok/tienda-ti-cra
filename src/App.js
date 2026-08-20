import React, { useState, useEffect, useMemo } from "react";
import Swal from "sweetalert2";
import "./App.css";

/* ---------------- ICONOS (SVG propios, sin dependencias) ---------------- */
const Icon = {
  Chip: (p) => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}>
      <rect x="6" y="6" width="12" height="12" rx="1" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  ),
  Search: (p) => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  ),
  Plus: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" {...p}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  Minus: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" {...p}>
      <path d="M5 12h14" />
    </svg>
  ),
  Trash: (p) => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}>
      <path d="M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2m2 0-1 14a1 1 0 01-1 1H7a1 1 0 01-1-1L5 6h14z" />
    </svg>
  ),
  Cart: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}>
      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.7 13.4a2 2 0 002 1.6h9.7a2 2 0 002-1.6L23 6H6" />
    </svg>
  ),
  X: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  ),
};

/* ---------------- DATA ---------------- */
const PRODUCTS = [
  { id: 1, sku: "LG-4060", title: "Laptop Gamer", specs: "Ryzen 7 · 16GB RAM · RTX 4060", price: 25000, url: "https://ss628.liverpool.com.mx/xl/1155050710.jpg" },
  { id: 2, sku: "KB-RGB1", title: "Teclado Mecánico RGB", specs: "Switches Red · Retroiluminación RGB", price: 1200, url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpMDLxJ9KH33NUOuFzPNlXxd8O-a17CSWKzw&s" },
  { id: 3, sku: "MN-27Q", title: "Monitor 27''", specs: "144Hz · QHD · Panel IPS", price: 4800, url: "https://ss628.liverpool.com.mx/xl/1141187135.jpg" },
  { id: 4, sku: "MS-16K", title: "Mouse Gamer", specs: "16000 DPI · 6 botones", price: 850, url: "https://http2.mlstatic.com/D_NQ_NP_860341-MLA74153714505_012024-O.webp" },
];

const fmt = (n) => n.toLocaleString("es-MX");

/* ---------------- HEADER ---------------- */
function Header({ cartCount, onCartClick }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="tti-header">
      <div className="tti-header-inner">
        <div className="tti-brand">
          <div className="tti-brand-icon"><Icon.Chip /></div>
          <div>
            <h1 className="tti-brand-title">TIENDA<span>.TI</span></h1>
            <p className="tti-brand-sub">HARDWARE &amp; PERIFÉRICOS</p>
          </div>
        </div>

        <div className="tti-status">
          <span className="tti-dot" />
          <span>SISTEMA EN LÍNEA · {time.toLocaleDateString("es-MX")}</span>
        </div>

        <button className="tti-cart-btn" onClick={onCartClick}>
          <Icon.Cart />
          <span>{String(cartCount).padStart(2, "0")}</span>
        </button>
      </div>
      <div className="tti-header-line" />
    </header>
  );
}

/* ---------------- SEARCH ---------------- */
function SearchBar({ term, setTerm }) {
  return (
    <div className="tti-search">
      <Icon.Search />
      <span className="tti-prompt">&gt;</span>
      <input
        placeholder="buscar_componente..."
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        aria-label="Buscar producto"
      />
    </div>
  );
}

/* ---------------- PRODUCT CARD ---------------- */
function ProductCard({ product, onAdd }) {
  return (
    <div className="tti-card">
      <span className="tti-corner tl" /><span className="tti-corner tr" />
      <span className="tti-corner bl" /><span className="tti-corner br" />
      <div className="tti-card-img-wrap">
        <img src={product.url} alt={product.title} className="tti-card-img" />
        <span className="tti-sku">{product.sku}</span>
      </div>
      <h3 className="tti-card-title">{product.title}</h3>
      <p className="tti-card-specs">{product.specs}</p>
      <div className="tti-card-footer">
        <span className="tti-price">${fmt(product.price)}</span>
        <button className="tti-add-btn" onClick={() => onAdd(product)}>
          <Icon.Plus /> Agregar
        </button>
      </div>
    </div>
  );
}

/* ---------------- GALLERY ---------------- */
function Gallery({ items, term, setTerm, onAdd }) {
  const filtered = useMemo(
    () => items.filter((p) => p.title.toLowerCase().includes(term.toLowerCase())),
    [items, term]
  );

  return (
    <section>
      <div className="tti-gallery-head">
        <div>
          <h2 className="tti-section-title">CATÁLOGO</h2>
          <p className="tti-section-sub">{String(filtered.length).padStart(2, "0")} COMPONENTES DISPONIBLES</p>
        </div>
        <SearchBar term={term} setTerm={setTerm} />
      </div>

      {filtered.length === 0 ? (
        <div className="tti-empty">
          <p>SIN RESULTADOS PARA "{term}" — intenta otro término</p>
        </div>
      ) : (
        <div className="tti-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  );
}

/* ---------------- CART LINE ---------------- */
function CartLine({ line, onInc, onDec, onRemove }) {
  return (
    <li className="tti-cart-line">
      <img src={line.url} alt={line.title} className="tti-cart-thumb" />
      <div className="tti-cart-info">
        <p className="tti-cart-title">{line.title}</p>
        <p className="tti-cart-unit">${fmt(line.price)} c/u</p>
      </div>
      <div className="tti-qty">
        <button onClick={() => onDec(line.id)}><Icon.Minus /></button>
        <span>{line.qty}</span>
        <button onClick={() => onInc(line.id)}><Icon.Plus /></button>
      </div>
      <button className="tti-remove" onClick={() => onRemove(line.id)} aria-label="Quitar">
        <Icon.Trash />
      </button>
    </li>
  );
}

/* ---------------- CART PANEL ---------------- */
function CartPanel({ open, onClose, lines, onInc, onDec, onRemove, onClear, onBuy }) {
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);

  return (
    <>
      {open && <div className="tti-overlay" onClick={onClose} />}
      <aside className={`tti-cart-panel ${open ? "open" : ""}`}>
        <div className="tti-cart-head">
          <h3>COLA DE ARMADO</h3>
          <button onClick={onClose}><Icon.X /></button>
        </div>

        <div className="tti-cart-body">
          {lines.length === 0 ? (
            <div className="tti-cart-empty">
              <Icon.Chip />
              <p>LA COLA ESTÁ VACÍA — agrega componentes del catálogo</p>
            </div>
          ) : (
            <ul>
              {lines.map((line) => (
                <CartLine key={line.id} line={line} onInc={onInc} onDec={onDec} onRemove={onRemove} />
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="tti-cart-summary">
            <div className="tti-cart-total-row">
              <span>{String(count).padStart(2, "0")} ARTÍCULOS · TOTAL</span>
              <span className="tti-total-amount">${fmt(total)}</span>
            </div>
            <div className="tti-cart-actions">
              <button className="tti-buy-btn" onClick={onBuy}>Comprar</button>
              <button className="tti-clear-btn" onClick={onClear} aria-label="Vaciar carrito">
                <Icon.Trash />
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="tti-footer">
      <div className="tti-footer-line" />
      <div className="tti-footer-inner">
        <p>© 2025 TIENDA.TI — TODOS LOS DERECHOS RESERVADOS</p>
        <p>HECHO CON <span className="tti-accent">♦</span> PARA GAMERS Y CREADORES</p>
      </div>
    </footer>
  );
}

/* ---------------- APP ---------------- */
function App() {
  const [lines, setLines] = useState([]);
  const [term, setTerm] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.id === product.id);
      if (existing) {
        return prev.map((l) => (l.id === product.id ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const inc = (id) => setLines((prev) => prev.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)));
  const dec = (id) =>
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, qty: l.qty - 1 } : l)).filter((l) => l.qty > 0));
  const remove = (id) => setLines((prev) => prev.filter((l) => l.id !== id));
  const clear = () => setLines([]);

  const buy = () => {
    Swal.fire({
      icon: "success",
      title: "¡Compra exitosa!",
      text: "Tu pedido ha sido registrado correctamente.",
      background: "#10241A",
      color: "#E8EDE9",
      confirmButtonColor: "#4DD8C4",
    });
    setLines([]);
    setCartOpen(false);
  };

  const cartCount = lines.reduce((sum, l) => sum + l.qty, 0);

  return (
    <div className="tti-app">
      <Header cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
      <main className="tti-main">
        <Gallery items={PRODUCTS} term={term} setTerm={setTerm} onAdd={addToCart} />
      </main>
      <Footer />
      <CartPanel
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        lines={lines}
        onInc={inc}
        onDec={dec}
        onRemove={remove}
        onClear={clear}
        onBuy={buy}
      />
    </div>
  );
}

export default App;