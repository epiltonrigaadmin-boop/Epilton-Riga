import HomePage from "@/components/HomePage";
import { loadGoogleSheetsContent } from "@/lib/googleSheets";
import { homeMetadata } from "@/lib/seo";

export const revalidate = 300;
export const metadata = homeMetadata("lv");

export default async function Page() {
  const content = await loadGoogleSheetsContent();
  return <HomePage lang="lv" initialContent={content} />;
}
