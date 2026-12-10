import { getT } from "@/lib/i18n/dash/server";
import { AccountPanel } from "@/components/dashboard/AccountPanel";

export function generateMetadata() {
  return { title: getT().t("Account") };
}

export default function AccountPage() {
  return <AccountPanel />;
}
