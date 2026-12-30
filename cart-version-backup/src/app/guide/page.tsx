import { Guide } from "@/components/Guide";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Which Chair Suits Me?", "Pick a chair by your daily sitting hours and budget.", "/guide/");

export default function Page() {
  return <div className="wrap pt-10"><h1 className="mb-6 font-serif text-4xl">Which chair suits me?</h1><Guide /></div>;
}
