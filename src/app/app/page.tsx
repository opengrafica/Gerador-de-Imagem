import { RotinaProvider } from "@/lib/rotina-context";
import AppShell from "./app-shell";

export default function AppPage() {
  return (
    <RotinaProvider>
      <AppShell />
    </RotinaProvider>
  );
}
