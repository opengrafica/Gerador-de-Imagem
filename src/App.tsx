import { Navigate, Route, Routes, useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import { LandingPage } from "@/pages/LandingPage";
import { CreateResumePage } from "@/pages/CreateResumePage";
import { PaymentPage } from "@/pages/PaymentPage";
import { SuccessPage } from "@/pages/SuccessPage";
import { ErrorPaymentPage } from "@/pages/ErrorPaymentPage";
import { LoginPage } from "@/pages/LoginPage";
import { MyResumesPage } from "@/pages/MyResumesPage";
import { AdminPage } from "@/pages/AdminPage";
import { AffiliatesPage } from "@/pages/AffiliatesPage";
import { setAffiliateCode } from "@/lib/store";

function AffiliateCapture() {
  const [params] = useSearchParams();
  useEffect(() => {
    const ref = params.get("ref");
    if (ref) setAffiliateCode(ref);
  }, [params]);
  return null;
}

export default function App() {
  return (
    <>
      <AffiliateCapture />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/criar" element={<CreateResumePage />} />
        <Route path="/pagamento/:resumeId" element={<PaymentPage />} />
        <Route path="/sucesso/:resumeId" element={<SuccessPage />} />
        <Route path="/erro-pagamento/:resumeId" element={<ErrorPaymentPage />} />
        <Route path="/entrar" element={<LoginPage />} />
        <Route path="/meus-curriculos" element={<MyResumesPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/afiliados" element={<AffiliatesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
