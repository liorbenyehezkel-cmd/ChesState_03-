import { getT } from "@/lib/i18n/dash/server";
import { PayoutOverview } from "@/components/dashboard/PayoutOverview";

export function generateMetadata() {
  return { title: getT().t("Payout") };
}

export default function PayoutPage() {
  return <PayoutOverview />;
}
