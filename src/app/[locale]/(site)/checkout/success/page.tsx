import PaymentVerification from "@/features/site/checkout/components/payment-verifications";
import { pageMetadata } from "@/shared/lib/utils/seo.util";

export const generateMetadata = pageMetadata(
  "paymentVerification",
  "/checkout/success",
  { index: false },
);

interface Props {
  searchParams: Promise<{
    session_id?: string;
  }>;
}

export default async function PaymentSuccessPage({ searchParams }: Props) {
  const { session_id } = await searchParams;

  return <PaymentVerification sessionId={session_id ?? ""} />;
}
