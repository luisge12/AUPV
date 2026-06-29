"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Send, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  ArrowLeft,
  Users,
  Sparkles,
  Database
} from "lucide-react";

export default function Registro() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    helpType: "Donación Financiera",
    message: ""
  });
  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (title, message, type = "success") => {
    setToast({ title, message, type });
    setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);

    try {
      const res = await fetch("/api/helpers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const result = await res.json();

      if (res.ok && result.success) {
        showToast(
          "¡Registro Completado!",
          `Gracias ${formData.name}. Hemos enviado un correo de agradecimiento a ${formData.email}.`
        );
        setFormData({
          name: "",
          email: "",
          phone: "",
          helpType: "Donación Financiera",
          message: ""
        });
      } else {
        showToast("Error de Registro", result.error || "No se pudo guardar la información.", "error");
      }
    } catch (err) {
      console.error("Form Submit Error:", err);
      showToast("Error de Conexión", "No se pudo comunicar con el servidor backend.", "error");
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <>
      {/* Header Simplificado */}
      <header className="header">
        <div className="container header-container">
          <Link href="/" className="logo">
            <Sparkles size={24} style={{ color: "var(--accent-gold)" }} />
            <span>Artistas por Venezuela</span>
          </Link>
          <nav>
            <ul className="nav-links" style={{ display: "flex", gap: "24px" }}>
              <li>
                <Link href="/" className="nav-link" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <ArrowLeft size={14} /> Volver al Inicio
                </Link>
              </li>
              <li>
                <Link href="/registros" className="nav-link" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Database size={14} /> Ver Registros
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <section className="section" style={{ padding: "80px 0" }}>
          <div className="container" style={{ maxWidth: "800px" }}>
            
            {/* Cabecera */}
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <div className="hero-badge">
                <Users size={14} style={{ fill: "currentColor" }} /> Registro de Colaboradores
              </div>
              <h1 style={{ fontSize: "36px", marginBottom: "16px", fontFamily: "var(--font-title)" }}>
                Únete a la Red de Apoyo
              </h1>
              <p style={{ maxWidth: "600px", margin: "0 auto" }}>
                Completa el formulario para registrarte. Al guardarse tu información, nuestro sistema te enviará un correo de confirmación automático y nuestro equipo se contactará contigo.
              </p>
            </div>

            {/* Tarjeta del Formulario */}
            <div className="glass-card" style={{ maxWidth: "640px", margin: "0 auto" }}>
              <form onSubmit={handleFormSubmit} className="form-container">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Nombre Completo *</label>
                  <input
                    type="text"
                    id="name"
                    className="form-input"
                    placeholder="Ej. Luis González"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Correo Electrónico *</label>
                  <input
                    type="email"
                    id="email"
                    className="form-input"
                    placeholder="Ej. luis@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Teléfono de Contacto (Opcional)</label>
                  <input
                    type="tel"
                    id="phone"
                    className="form-input"
                    placeholder="Ej. +58 412 1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="helpType">¿Cómo deseas colaborar? *</label>
                  <select
                    id="helpType"
                    className="form-select"
                    value={formData.helpType}
                    onChange={(e) => setFormData({ ...formData, helpType: e.target.value })}
                    required
                  >
                    <option value="Donación Financiera">Donación Financiera</option>
                    <option value="Donación de Obras de Arte">Donar Obra de Arte propia</option>
                    <option value="Voluntariado de Campo">Voluntariado de Campo</option>
                    <option value="Difusión y Prensa">Difusión / Publicidad</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Mensaje o Propuesta detallada</label>
                  <textarea
                    id="message"
                    className="form-textarea"
                    placeholder="Cuéntanos cómo te gustaría involucrarte..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary form-submit-btn"
                  disabled={formLoading}
                  style={{ width: "100%", marginTop: "10px" }}
                >
                  {formLoading ? (
                    <>
                      <RefreshCw className="animate-spin" size={18} /> Registrando...
                    </>
                  ) : (
                    <>
                      Enviar Registro <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Enlace alternativo */}
            <div style={{ textAlign: "center", marginTop: "30px" }}>
              <Link href="/" className="btn btn-secondary" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <ArrowLeft size={16} /> Volver a la Galería
              </Link>
            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container" style={{ textAlign: "center" }}>
          <p>© {new Date().getFullYear()} Artistas por Venezuela. Proceso de registro benéfico costo cero.</p>
        </div>
      </footer>

      {/* Toast */}
      {toast && (
        <div className="toast-container">
          <div className={`toast ${toast.type === "success" ? "toast-success" : "toast-error"}`}>
            <div className="toast-icon">
              {toast.type === "success" ? <CheckCircle size={20} /> : <XCircle size={20} />}
            </div>
            <div className="toast-content">
              <div className="toast-title">{toast.title}</div>
              <div className="toast-message">{toast.message}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
