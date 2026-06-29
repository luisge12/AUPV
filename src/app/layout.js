import "./globals.css";

export const metadata = {
  title: "Artistas por Venezuela | Arte con Causa",
  description: "Plataforma informativa y catálogo de arte cuyos fondos recaudados se destinan íntegramente a ayudar a familias venezolanas que lo perdieron todo.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <div className="app-container">
          {children}
        </div>
      </body>
    </html>
  );
}
