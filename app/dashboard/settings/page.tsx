import { getT } from "@/lib/i18n/dash/server";
import { SettingsPanel } from "@/components/dashboard/SettingsPanel";

export function generateMetadata() {
  return { title: getT().t("Settings") };
}

export default function SettingsPage() {
  return <SettingsPanel />;
}
