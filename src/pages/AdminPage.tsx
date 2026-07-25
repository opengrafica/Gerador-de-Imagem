import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Shell } from "@/components/layout/Shell";
import { Card, SectionTitle } from "@/components/ui";
import { formatBRL } from "@/lib/mercadopago";
import { getAnalytics } from "@/lib/store";

export function AdminPage() {
  const stats = getAnalytics();

  const cards = [
    { label: "Total de usuários", value: String(stats.totalUsers) },
    { label: "Total de vendas", value: String(stats.totalSales) },
    { label: "Receita mensal", value: formatBRL(stats.monthlyRevenue) },
    { label: "Currículos gerados", value: String(stats.resumesGenerated) },
    { label: "Taxa de conversão", value: `${stats.conversionRate}%` },
  ];

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <SectionTitle
          title="Painel Administrativo"
          subtitle="Métricas com dados demo + vendas reais desta sessão."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {cards.map((c) => (
            <Card key={c.label}>
              <p className="text-xs uppercase tracking-wide text-muted">{c.label}</p>
              <p className="mt-2 text-2xl font-bold text-ink">{c.value}</p>
            </Card>
          ))}
        </div>

        <Card className="mt-6 h-80">
          <p className="mb-4 font-semibold text-ink">Vendas (7 dias)</p>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={stats.salesByDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-line)" />
              <XAxis dataKey="day" stroke="var(--color-muted)" fontSize={12} />
              <YAxis stroke="var(--color-muted)" fontSize={12} />
              <Tooltip />
              <Bar dataKey="sales" fill="var(--color-brand)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="mt-6 overflow-x-auto">
          <p className="mb-4 font-semibold text-ink">Histórico de pagamentos</p>
          <table className="min-w-full text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="pb-2 pr-4">Data</th>
                <th className="pb-2 pr-4">Produto</th>
                <th className="pb-2 pr-4">Valor</th>
                <th className="pb-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.payments.map((p) => (
                <tr key={p.id} className="border-t border-line">
                  <td className="py-2 pr-4">{new Date(p.createdAt).toLocaleString("pt-BR")}</td>
                  <td className="py-2 pr-4">{p.product}</td>
                  <td className="py-2 pr-4">{formatBRL(p.amount)}</td>
                  <td className="py-2">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </Shell>
  );
}
