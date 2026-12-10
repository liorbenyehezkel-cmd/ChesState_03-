import { getT } from "@/lib/i18n/dash/server";
import { ExploreDesk } from "@/components/dashboard/ExploreDesk";
import { liveCatalog } from "@/lib/dashboard/projects";

export function generateMetadata() {
  return { title: getT().t("Explore") };
}

export default function ExplorePage() {
  return <ExploreDesk projects={liveCatalog()} />;
}
