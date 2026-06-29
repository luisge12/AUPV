"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Database, 
  RefreshCw, 
  Search, 
  ArrowLeft,
  Sparkles,
  UserPlus,
  Calendar,
  Mail,
  Phone
} from "lucide-react";

export default function Registros() {
  const [helpersList, setHelpersList] = useState([]);
  const [dbLoading, setDbLoading] = useState(false);
  const [dbSearch, setDbSearch] = useState("");

  const fetchHelpers = async () => {
    setDbLoading(true);
    try {
      const res = await fetch("/api/helpers");
      const data = await res.json();
      if (data.success) {
        setHelpersList(data.data);
      } else {
        console.error("Failed to load database content");
      }
    } catch (err) {
      console.error("DB Fetch Error:", err);
    } finally {
      setDbLoading(false);
    }
  };

  useEffect(() => {
    fetchHelpers();
  }, []);

  const filteredHelpers = helpersList.filter(h => 
    h.name.toLowerCase().includes(dbSearch.toLowerCase()) || 
    h.email.toLowerCase().includes(dbSearch.toLowerCase()) ||
    h.help_type.toLowerCase().includes(dbSearch.toLowerCase())
  );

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
                <Link href="/registro" className="nav-link" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <UserPlus size={14} /> Registrar Nuevo
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <section className="section" style={{ padding: "80px 0" }}>
          <div className="container">
            
            {/* Cabecera del Panel */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "40px", flexWrap: "wrap", gap: "20px" }}>
              <div>
                <div className="hero-badge">
                  <Database size={14} /> Panel Administrativo
                </div>
                <h1 style={{ fontSize: "36px", marginTop: "8px", fontFamily: "var(--font-title)" }}>
                  Monitor de Base de Datos
                </h1>
                <p style={{ margin: "6px 0 0 0", color: "var(--text-secondary)" }}>
                  Registros de colaboradores guardados en tiempo real (Base de Datos Local SQLite/JSON o Supabase).
                </p>
              </div>

              {/* Controles de Búsqueda y Recarga */}
              <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ position: "relative" }}>
                  <input
                    type="text"
                    placeholder="Buscar por nombre, correo o tipo..."
                    className="form-input"
                    style={{ padding: "10px 14px 10px 38px", fontSize: "14px", width: "280px", minHeight: "auto", borderRadius: "10px" }}
                    value={dbSearch}
                    onChange={(e) => setDbSearch(e.target.value)}
                  />
                  <Search size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
                </div>
                <button 
                  onClick={fetchHelpers} 
                  className="btn btn-secondary"
                  style={{ padding: "10px 16px", borderRadius: "10px", display: "flex", alignItems: "center", gap: "8px" }}
                  disabled={dbLoading}
                >
                  <RefreshCw size={16} className={dbLoading ? "animate-spin" : ""} />
                  Actualizar
                </button>
              </div>
            </div>

            {/* Listado / Tabla */}
            <div className="glass-card" style={{ padding: "30px", overflow: "hidden" }}>
              {dbLoading && helpersList.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-secondary)" }}>
                  <RefreshCw className="animate-spin" size={32} style={{ marginBottom: "16px", color: "var(--accent-gold)" }} />
                  <p>Cargando registros del sistema...</p>
                </div>
              ) : (
                <div style={{ overflowX: "auto", width: "100%" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px" }}>
                    <thead>
                      <tr style={{ borderBottom: "2px solid var(--card-border)", color: "#ffffff", textAlign: "left" }}>
                        <th style={{ padding: "14px 10px", fontWeight: "600", width: "160px" }}>
                          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Calendar size={14} /> Fecha</span>
                        </th>
                        <th style={{ padding: "14px 10px", fontWeight: "600" }}>Nombre</th>
                        <th style={{ padding: "14px 10px", fontWeight: "600" }}>
                          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Mail size={14} /> Correo</span>
                        </th>
                        <th style={{ padding: "14px 10px", fontWeight: "600" }}>
                          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Phone size={14} /> Teléfono</span>
                        </th>
                        <th style={{ padding: "14px 10px", fontWeight: "600" }}>Tipo de Ayuda</th>
                        <th style={{ padding: "14px 10px", fontWeight: "600" }}>Propuesta / Mensaje</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredHelpers.map((helper) => (
                        <tr 
                          key={helper.id} 
                          style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.03)", transition: "background 0.2s" }}
                          className="table-row-hover"
                        >
                          <td style={{ padding: "16px 10px", color: "var(--text-muted)", whiteSpace: "nowrap" }}>
                            {new Date(helper.created_at).toLocaleDateString("es-ES", { 
                              day: '2-digit', 
                              month: '2-digit', 
                              year: 'numeric',
                              hour: '2-digit', 
                              minute:'2-digit' 
                            })}
                          </td>
                          <td style={{ padding: "16px 10px", fontWeight: "500", color: "#ffffff" }}>{helper.name}</td>
                          <td style={{ padding: "16px 10px", color: "var(--accent-blue)" }}>{helper.email}</td>
                          <td style={{ padding: "16px 10px" }}>{helper.phone || "—"}</td>
                          <td style={{ padding: "16px 10px" }}>
                            <span style={{ 
                              fontSize: "12px", 
                              fontWeight: "500",
                              padding: "4px 10px", 
                              borderRadius: "12px", 
                              background: helper.help_type === "Donación Financiera" 
                                ? "rgba(245, 158, 11, 0.12)" 
                                : helper.help_type === "Voluntariado de Campo"
                                ? "rgba(255, 107, 107, 0.12)"
                                : "rgba(59, 130, 246, 0.12)",
                              color: helper.help_type === "Donación Financiera" 
                                ? "var(--accent-gold)" 
                                : helper.help_type === "Voluntariado de Campo"
                                ? "var(--accent-coral)"
                                : "var(--accent-blue)"
                            }}>
                              {helper.help_type}
                            </span>
                          </td>
                          <td 
                            style={{ 
                              padding: "16px 10px", 
                              color: "var(--text-secondary)", 
                              maxWidth: "280px", 
                              overflow: "hidden", 
                              textOverflow: "ellipsis", 
                              whiteSpace: "nowrap" 
                            }} 
                            title={helper.message}
                          >
                            {helper.message || "—"}
                          </td>
                        </tr>
                      ))}
                      {filteredHelpers.length === 0 && (
                        <tr>
                          <td colSpan="6" style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>
                            {dbSearch ? "No se encontraron colaboradores que coincidan con la búsqueda." : "No hay colaboradores registrados en la base de datos."}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Acciones del panel */}
            <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "40px" }}>
              <Link href="/" className="btn btn-secondary">
                <ArrowLeft size={16} /> Volver al Inicio
              </Link>
              <Link href="/registro" className="btn btn-primary">
                <UserPlus size={16} /> Registrar Colaborador
              </Link>
            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container" style={{ textAlign: "center" }}>
          <p>© {new Date().getFullYear()} Artistas por Venezuela. Panel de Auditoría Pública.</p>
        </div>
      </footer>
    </>
  );
}
