import { Security } from "@/components/security";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Безопасность | Cognitum",
  description: "Корпоративная безопасность Cognitum: изоляция данных, LDAP/AD, JWT, RBAC, аудит и комплаенс.",
};

export default function SecurityPage() {
  return (
    <main>
      <Security isFullPage />
    </main>
  );
}
