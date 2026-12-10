import { getT } from "@/lib/i18n/dash/server";
import { CommunityChat } from "@/components/dashboard/CommunityChat";

export function generateMetadata() {
  return { title: getT().t("Community") };
}

export default function CommunityPage() {
  return <CommunityChat />;
}