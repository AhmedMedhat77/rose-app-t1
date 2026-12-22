import PaymentVerification from "@/features/payment/components/payment-verifications";

interface Props {
  searchParams: Promise<{
    session_id?: string;
  }>;
}

export default async function PaymentSuccessPage({ searchParams }: Props) {
  const { session_id } = await searchParams;

  return <PaymentVerification sessionId={session_id ?? ""} />;
}
