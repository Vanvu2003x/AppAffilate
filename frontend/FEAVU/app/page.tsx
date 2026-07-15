import HeroBanner from "@/components/home/HeroBanner";
import EcommerceGrid from "@/components/home/EcommerceGrid";
import SocialLinks from "@/components/home/SocialLinks";
import Leaderboard from "@/components/home/Leaderboard";

export default function Home() {
  return (
    <div className="bg-[#fff8f2] dark:bg-slate-950">
      <div className="mx-auto max-w-[1460px] px-3 py-6 sm:px-5 sm:py-8 md:px-10 md:py-10">
        <HeroBanner />
        <EcommerceGrid />
        <SocialLinks />
        <Leaderboard />
      </div>
    </div>
  );
}
