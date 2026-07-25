import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { BrandLink, Button, cn } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

export function Navbar() {
  const { theme, toggle } = useTheme();
  const { user, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
        <BrandLink />
        <nav className="hidden items-center gap-5 text-sm text-muted md:flex">
          <a href="/#beneficios" className="hover:text-ink">
            Benefícios
          </a>
          <NavLink to="/criar" className={({ isActive }) => (isActive ? "text-ink" : "hover:text-ink")}>
            Criar
          </NavLink>
          <NavLink to="/meus-curriculos" className={({ isActive }) => (isActive ? "text-ink" : "hover:text-ink")}>
            Meus Currículos
          </NavLink>
          <NavLink to="/afiliados" className={({ isActive }) => (isActive ? "text-ink" : "hover:text-ink")}>
            Afiliados
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => (isActive ? "text-ink" : "hover:text-ink")}>
            Admin
          </NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            className="rounded-full border border-line bg-surface p-2 text-ink"
            aria-label="Alternar tema"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {user ? (
            <>
              <span className="hidden text-xs text-muted sm:inline">{user.email}</span>
              <Button variant="secondary" onClick={signOut}>
                Sair
              </Button>
            </>
          ) : (
            <Link to="/entrar">
              <Button variant="secondary">Entrar</Button>
            </Link>
          )}
          <Link to="/criar" className={cn("hidden sm:inline-flex")}>
            <Button variant="cta">Criar meu currículo agora</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line py-8 text-center text-sm text-muted">
      © {new Date().getFullYear()} CurrículoJá — currículo profissional com IA
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
