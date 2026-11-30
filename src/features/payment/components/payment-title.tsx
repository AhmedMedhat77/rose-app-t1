import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

export default function PaymentTitle() {
  const t = useTranslations("paymentMethod");
  return (
    <div className="align-center flex gap-5">
      <Link
        href="/addresses"
        className="text-text-plain bg-bg-muted align-center font-mulish flex w-fit rounded-[10px] p-2 text-sm leading-[150%] font-semibold tracking-normal"
      >
        {" "}
        <ArrowLeft className="text-text-plain self-center" size="20" />
        Back{" "}
      </Link>
      <h2 className="font-primary text-[30px] leading-none font-semibold tracking-normal">
        {t("paymentMethod")}
      </h2>
    </div>
  );
}
