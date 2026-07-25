import { Link } from "react-router-dom";
import { Shell } from "@/components/layout/Shell";
import { Button, Card, SectionTitle } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { getMyResumes } from "@/lib/store";

export function MyResumesPage() {
  const { user } = useAuth();
  const resumes = getMyResumes();

  if (!user) {
    return (
      <Shell>
        <div className="mx-auto max-w-lg px-4 py-16 text-center">
          <h1 className="text-2xl font-semibold">Faça login para ver seus currículos</h1>
          <Link to="/entrar" className="mt-4 inline-block">
            <Button variant="cta">Entrar</Button>
          </Link>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="mx-auto max-w-4xl px-4 py-10 md:px-6">
        <SectionTitle title="Meus Currículos" subtitle={`Logado como ${user.email}`} />
        <div className="mb-4">
          <Link to="/criar">
            <Button variant="cta">Criar novo</Button>
          </Link>
        </div>
        <div className="space-y-3">
          {resumes.length === 0 && (
            <Card>
              <p className="text-muted">Nenhum currículo ainda.</p>
            </Card>
          )}
          {resumes.map((r) => (
            <Card key={r.id} className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-ink">{r.data.fullName}</p>
                <p className="text-sm text-muted">
                  Modelo {r.templateId} · {r.paid ? "Pago" : "Aguardando pagamento"} ·{" "}
                  {new Date(r.createdAt).toLocaleString("pt-BR")}
                </p>
              </div>
              <div className="flex gap-2">
                {!r.paid ? (
                  <Link to={`/pagamento/${r.id}`}>
                    <Button variant="cta">Pagar</Button>
                  </Link>
                ) : (
                  <Link to={`/sucesso/${r.id}`}>
                    <Button>Abrir / Baixar</Button>
                  </Link>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Shell>
  );
}
