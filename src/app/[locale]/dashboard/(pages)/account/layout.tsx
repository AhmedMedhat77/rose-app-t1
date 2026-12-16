import { ReactNode } from "react";

interface AccountLayoutProps {
  children: ReactNode;
}

export default function AccountLayout({ children }: AccountLayoutProps) {
  return <div className="p-6">{children}</div>;
}
