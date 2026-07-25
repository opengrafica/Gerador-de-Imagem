import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Shell } from "@/components/layout/Shell";
import { Button, Card, Input, Label, SectionTitle } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { requestPasswordReset } from "@/lib/store";

export function LoginPage() {
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup" | "forgot">("login");
  const [email, setEmail] = useState("ana.clara@email.com");
  const [password, setPassword] = useState("demo123");
  const [fullName, setFullName] = useState("Ana Clara Mendes");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mode === "forgot") {
      setMsg(requestPasswordReset(email).message);
      return;
    }
    if (mode === "signup") {
      signUp({ email, password, fullName, phone });
    } else {
      signIn(email, password);
    }
    navigate("/meus-curriculos");
  }

  return (
    <Shell>
      <div className="mx-auto max-w-md px-4 py-12">
        <SectionTitle
          title={mode === "forgot" ? "Recuperar senha" : mode === "signup" ? "Criar conta" : "Entrar"}
          subtitle="Demo local — qualquer senha funciona."
        />
        <Card>
          <form className="space-y-4" onSubmit={onSubmit}>
            {mode === "signup" && (
              <>
                <div>
                  <Label>Nome completo</Label>
                  <Input value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                </div>
                <div>
                  <Label>Telefone</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
              </>
            )}
            <div>
              <Label>E-mail</Label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            {mode !== "forgot" && (
              <div>
                <Label>Senha</Label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            )}
            <Button type="submit" variant="cta" className="w-full">
              {mode === "forgot" ? "Enviar link" : mode === "signup" ? "Cadastrar" : "Entrar"}
            </Button>
          </form>
          <div className="mt-4 space-y-2 text-sm text-muted">
            {mode !== "login" && (
              <button type="button" className="text-brand" onClick={() => setMode("login")}>
                Já tenho conta
              </button>
            )}
            {mode === "login" && (
              <>
                <button type="button" className="block text-brand" onClick={() => setMode("signup")}>
                  Criar conta
                </button>
                <button type="button" className="block text-brand" onClick={() => setMode("forgot")}>
                  Esqueci minha senha
                </button>
              </>
            )}
            <Link to="/" className="block">
              Voltar
            </Link>
          </div>
          {msg ? <p className="mt-3 text-sm text-success">{msg}</p> : null}
        </Card>
      </div>
    </Shell>
  );
}
