import { Guide } from "@/components/Guide";
import { HeroBand } from "@/components/HeroBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Which Chair Suits Me?", "Pick a chair by your daily sitting hours and budget.", "/guide/");

export default function Page() {
  return (
    <>
      <HeroBand image="ergonomic" title="Which chair suits me?" intro="Answer two questions and see the chairs that fit." compact />
      <div className="wrap"><Guide /></div>
    </>
  );
}
