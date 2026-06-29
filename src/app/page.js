"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Heart, 
  ShoppingBag, 
  Users, 
  ExternalLink, 
  Phone, 
  Database,
  ChevronRight,
  Sparkles,
  ArrowRight,
  MessageSquare
} from "lucide-react";

// Products Database
const PRODUCTS = [
  {
    id: "1",
    title: "Renacer de la Esperanza",
    category: "Pinturas",
    description: "Óleo abstracto sobre lienzo que representa la salida del sol sobre la tempestad. Colores cálidos y vibrantes que transmiten optimismo y renovación.",
    price: 250,
    image: "/assets/renacer_esperanza.png",
    details: "Tamaño: 80x100 cm | Material: Óleo sobre lienzo premium | Año: 2026. Se entrega con certificado de autenticidad firmado por el artista. El 100% de la venta va destinado a la compra de materiales de reconstrucción."
  },
  {
    id: "2",
    title: "Atardecer en el Ávila",
    category: "Láminas",
    description: "Grabado digital de edición limitada que captura la silueta majestuosa del cerro El Ávila con los colores intensos del atardecer caraqueño.",
    price: 45,
    image: "/assets/atardecer_avila.png",
    details: "Tamaño: A3 (29.7x42 cm) | Material: Papel texturizado de bellas artes de 300g | Año: 2026. Edición limitada de 50 copias numeradas. Ideal para enmarcar."
  },
  {
    id: "3",
    title: "Orquídea Nacional",
    category: "Láminas",
    description: "Acuarela elegante y detallada de la flor de mayo nacional de Venezuela, adornada con detalles de tinta dorada que representan la riqueza natural del país.",
    price: 35,
    image: "/assets/orquidea_nacional.png",
    details: "Tamaño: 30x40 cm | Material: Impresión digital giclée de alta resolución | Año: 2026. Los detalles dorados aportan reflejos hermosos bajo iluminación directa."
  },
  {
    id: "4",
    title: "Vuelo Libertario",
    category: "Esculturas",
    description: "Escultura en bronce pulido montada sobre una base de madera noble, representando el despegue de un ave y la libertad de reconstruir el destino.",
    price: 450,
    image: "/assets/vuelo_libertario.png",
    details: "Tamaño: H: 35 cm, W: 20 cm | Material: Bronce fundido y madera de caoba | Año: 2026. Pieza única esculpida a mano. El 100% va destinado a fondos de emergencia médica."
  }
];

export default function Home() {
  // Navigation & UI States
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Filter products by category
  const filteredProducts = activeFilter === "Todos" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeFilter);

  // Generate WhatsApp buy message
  const getWhatsAppLink = (productTitle) => {
    const phone = "584120000000"; // Customizable phone number
    const text = encodeURIComponent(
      `Hola! Estoy interesado en adquirir la obra de arte "${productTitle}" de la galería de "Artistas por Venezuela" para apoyar la causa benéfica. Me gustaría conocer la disponibilidad, métodos de pago y detalles de envío.`
    );
    return `https://wa.me/${phone}?text=${text}`;
  };

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container header-container">
          <Link href="/" className="logo">
            <Sparkles size={24} style={{ color: "var(--accent-gold)" }} />
            <span>Artistas por Venezuela</span>
          </Link>
          <nav>
            <ul className="nav-links">
              <li><a href="#causa" className="nav-link">Nuestra Causa</a></li>
              <li><a href="#catalogo" className="nav-link">Catálogo de Arte</a></li>
              <li>
                <Link href="/registro" className="nav-link" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  Cómo Ayudar
                </Link>
              </li>
              <li>
                <Link href="/registros" className="nav-link" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Database size={14} /> Ver Registros
                </Link>
              </li>
            </ul>
          </nav>
          <Link href="/registro" className="header-cta">
            Registrar Ayuda
          </Link>
        </div>
      </header>

      <main className="main-content">
        
        {/* Hero Section */}
        <section className="hero">
          <div className="container">
            <div className="hero-badge">
              <Heart size={14} style={{ fill: "currentColor" }} /> El Arte cura y reconstruye
            </div>
            <h1 className="hero-title">
              Canalizamos el Talento de Nuestros <span>Artistas</span> para Reconstruir Vidas
            </h1>
            <p className="hero-description text-secondary">
              Artistas por Venezuela es una plataforma benéfica. Exponemos y promocionamos obras de arte exclusivas y productos creativos donde el 100% de los fondos recaudados se destina a ayudar a familias venezolanas afectadas por desastres naturales y crisis extremas que lo perdieron todo.
            </p>
            <div className="hero-actions">
              <a href="#catalogo" className="btn btn-primary">
                <ShoppingBag size={18} /> Ver Galería de Arte
              </a>
              <Link href="/registro" className="btn btn-secondary">
                <Users size={18} /> Registrarse como Colaborador
              </Link>
            </div>

            {/* Stats Dashboard */}
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">4</div>
                <div className="stat-label">Obras en Galería</div>
              </div>
              <div className="stat-item" style={{ borderLeft: "1px solid var(--card-border)", borderRight: "1px solid var(--card-border)" }}>
                <div className="stat-number">$1,450+</div>
                <div className="stat-label">Metas de Recaudación</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">35</div>
                <div className="stat-label">Familias por Beneficiar</div>
              </div>
            </div>
          </div>
        </section>

        {/* Cause / Info Section */}
        <section id="causa" className="section" style={{ background: "rgba(255, 255, 255, 0.01)", borderTop: "1px solid var(--card-border)", borderBottom: "1px solid var(--card-border)" }}>
          <div className="container">
            <div className="grid-2">
              <div>
                <div className="hero-badge" style={{ color: "var(--accent-coral)", background: "rgba(255, 107, 107, 0.1)", border: "1px solid rgba(255, 107, 107, 0.2)" }}>
                  La Emergencia no Espera
                </div>
                <h2 className="section-title" style={{ fontSize: "40px", marginBottom: "20px" }}>¿A dónde van los fondos?</h2>
                <p style={{ fontSize: "16px", marginBottom: "24px" }}>
                  Las lluvias torrenciales y los deslaves recientes han dejado a decenas de familias sin hogar, vestimenta, alimentos o acceso a servicios médicos básicos en varias comunidades del país.
                </p>
                <div className="causes-list">
                  <div className="cause-item">
                    <div className="cause-icon-container">
                      <Heart size={20} />
                    </div>
                    <div>
                      <h3 className="cause-item-title">Alimentos y Kits de Higiene</h3>
                      <p style={{ fontSize: "14px" }}>Proporcionamos canastas de alimentos no perecederos y kits sanitarios de emergencia inmediata a refugios temporales.</p>
                    </div>
                  </div>
                  <div className="cause-item">
                    <div className="cause-icon-container" style={{ color: "var(--accent-blue)", background: "rgba(59, 130, 246, 0.1)" }}>
                      <Database size={20} />
                    </div>
                    <div>
                      <h3 className="cause-item-title">Materiales de Reconstrucción</h3>
                      <p style={{ fontSize: "14px" }}>Apoyamos con bloques, láminas de zinc, cemento y tuberías a las cuadrillas comunitarias para reparar viviendas dañadas.</p>
                    </div>
                  </div>
                  <div className="cause-item">
                    <div className="cause-icon-container" style={{ color: "var(--accent-coral)", background: "rgba(255, 107, 107, 0.1)" }}>
                      <Users size={20} />
                    </div>
                    <div>
                      <h3 className="cause-item-title">Apoyo a los Creadores</h3>
                      <p style={{ fontSize: "14px" }}>Fomentamos el empleo creativo comprando materiales e insumos a artistas venezolanos para que sigan plasmando identidad y esperanza.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="causes-visual" style={{ background: "linear-gradient(rgba(11, 11, 15, 0.5), rgba(11, 11, 15, 0.8)), url('/assets/renacer_esperanza.png') center/cover" }}>
                <div style={{ position: "absolute", bottom: "40px", left: "40px", right: "40px" }}>
                  <blockquote style={{ fontSize: "20px", fontStyle: "italic", fontFamily: "var(--font-title)", color: "#ffffff", marginBottom: "12px", lineHeight: "1.4" }}>
                    &ldquo;El arte no cambia el mundo de forma inmediata, pero tiene el poder de sanar las almas de quienes lo han perdido todo e iniciar la reconstrucción.&rdquo;
                  </blockquote>
                  <cite style={{ fontSize: "14px", color: "var(--accent-gold)", fontWeight: "500", textTransform: "uppercase" }}>
                    — Colectivo de Artistas por Venezuela
                  </cite>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Catalog Section */}
        <section id="catalogo" className="section">
          <div className="container">
            <div className="section-header">
              <div className="hero-badge">Galería de Solidaridad</div>
              <h2 className="section-title">Obras y Productos para Venta</h2>
              <p className="section-subtitle text-secondary">
                Adquiere una pieza única creada por manos talentosas. Cada compra financia directamente la ayuda humanitaria.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="catalog-filters">
              {["Todos", "Pinturas", "Láminas", "Esculturas"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image-container">
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="product-img"
                    />
                    <span className="product-badge">Con Causa</span>
                  </div>
                  <div className="product-info">
                    <span className="product-category">{product.category}</span>
                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-desc">{product.description}</p>
                    <div className="product-footer">
                      <div className="product-price">${product.price}</div>
                      <button 
                        onClick={() => setSelectedProduct(product)}
                        className="product-btn"
                      >
                        Me interesa <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Redirection / CTA Call to Action Section */}
        <section id="ayudar" className="section" style={{ background: "rgba(255, 255, 255, 0.01)", borderTop: "1px solid var(--card-border)" }}>
          <div className="container">
            <div className="glass-card" style={{ padding: "60px 40px", textAlign: "center" }}>
              <div className="hero-badge" style={{ color: "var(--accent-gold)" }}>Únete a la Red de Colaboración</div>
              <h2 className="section-title" style={{ fontSize: "36px", marginBottom: "16px" }}>¿Cómo te gustaría formar parte?</h2>
              <p style={{ maxWidth: "650px", margin: "0 auto 36px auto", fontSize: "16px" }}>
                Buscamos voluntarios de campo, creadores que deseen donar obras de arte para subastas, y personas que nos ayuden a difundir. Cada registro de colaborador se almacena en el sistema y recibe un correo de seguimiento automático.
              </p>
              
              <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
                <Link href="/registro" className="btn btn-primary" style={{ padding: "14px 32px" }}>
                  Registrar Colaboración <ArrowRight size={16} />
                </Link>
                <Link href="/registros" className="btn btn-secondary" style={{ padding: "14px 32px" }}>
                  <Database size={16} /> Ver Monitor de Registros (Público)
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">Artistas por Venezuela</div>
              <p style={{ fontSize: "14px", maxWidth: "350px", color: "var(--text-secondary)" }}>
                Plataforma benéfica sin fines de lucro. Todos los ingresos de las ventas de obras de arte se canalizan a ayudas humanitarias verificadas.
              </p>
            </div>
            <div>
              <div className="footer-title">Enlaces Útiles</div>
              <ul className="footer-links">
                <li><a href="#causa" className="footer-link">Nuestra Causa</a></li>
                <li><a href="#catalogo" className="footer-link">Catálogo de Arte</a></li>
                <li><Link href="/registro" className="footer-link">Registrar Colaboración</Link></li>
                <li><Link href="/registros" className="footer-link">Ver Registros</Link></li>
              </ul>
            </div>
            <div>
              <div className="footer-title">Contacto</div>
              <ul className="footer-links" style={{ fontSize: "14px" }}>
                <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Phone size={14} style={{ color: "var(--accent-gold)" }} /> +58 412-0000000
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <MessageSquare size={14} style={{ color: "var(--accent-gold)" }} /> contacto@artistasporvenezuela.org
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div>© {new Date().getFullYear()} Artistas por Venezuela. Todos los derechos reservados.</div>
            <div>Diseño premium con causa social</div>
          </div>
        </div>
      </footer>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              <XCircle size={20} />
            </button>
            <div className="modal-body">
              <div className="modal-product-grid">
                <div className="modal-image-container">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div>
                  <span className="product-category">{selectedProduct.category}</span>
                  <h3 className="modal-product-title">{selectedProduct.title}</h3>
                  <div className="modal-price">${selectedProduct.price}</div>
                  <p className="modal-description">{selectedProduct.description}</p>
                </div>
              </div>
              
              <div className="glass-card" style={{ marginTop: "24px", padding: "20px", fontSize: "14px" }}>
                <h4 style={{ color: "#ffffff", fontWeight: "600", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Sparkles size={16} style={{ color: "var(--accent-gold)" }} /> Ficha Técnica e Impacto
                </h4>
                <p style={{ margin: 0, color: "var(--text-secondary)", lineHeight: "1.5" }}>
                  {selectedProduct.details}
                </p>
              </div>

              <div style={{ display: "flex", gap: "12px", marginTop: "30px" }}>
                <a 
                  href={getWhatsAppLink(selectedProduct.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ flexGrow: 1, justifyContent: "center" }}
                >
                  Adquirir Obra por WhatsApp <ExternalLink size={16} />
                </a>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="btn btn-secondary"
                >
                  Volver
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
