import { Button } from "@/components/ui/button";
import Link from "next/link";

const CallToActionSection = () => {
  return (
    <section className="max-w-250 mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="bg-linear-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-2xl p-12 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Ready to Transform Your Retros?
        </h2>
        <p className="text-lg text-slate-300 mb-8">
          Upload your sprint notes and get actionable insights in seconds
        </p>
        <Link href="/retro/create">
          <Button className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 text-lg py-6 px-10 rounded-md cursor-pointer">
            Start Analyzing Now
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default CallToActionSection;
