import type { Metadata } from "next";
import SucessoClient from "./SucessoClient";

export const metadata: Metadata = {
  title: "Pagamento confirmado",
  robots: { index: false },
};

export default function SucessoPage({
  searchParams,
}: {
  searchParams: { session_id?: string };
}) {
  return <SucessoClient sessionId={searchParams.session_id || null} />;
}
