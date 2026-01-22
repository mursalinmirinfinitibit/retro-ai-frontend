import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@radix-ui/themes";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative max-w-360 mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30">
            <span className="text-blue-300 text-sm font-semibold">
              AI-Powered Sprint Analysis
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
            Turn Sprint Notes into{" "}
            <span className="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Actionable Insights
            </span>
          </h1>

          <p className="text-xl text-slate-300 mb-8 leading-relaxed">
            Upload your sprint retrospective notes and let our AI agent
            automatically analyze sentiment, extract themes, identify action
            items, and generate structured insights in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/retro/create">
              <Button className="w-full sm:w-auto bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 text-lg py-3 px-8 rounded-md flex items-center gap-2 cursor-pointer">
                Analyze Your First Sprint
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                variant="outline"
                className="w-full sm:w-auto border-slate-600 text-slate-300 hover:text-white hover:bg-slate-800 text-lg py-3 rounded-md px-8 border cursor-pointer"
              >
                View Past Analysis
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative">
          <div className="absolute inset-0 bg-linear-to-r from-blue-600/30 to-cyan-600/30 rounded-2xl blur-3xl"></div>
          <div className="relative bg-linear-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-8">
            <div className="space-y-4">
              <div className="h-12 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-lg border border-blue-500/30 flex items-center px-4">
                <span className="text-slate-400 text-sm">Sprint Notes</span>
              </div>
              <div className="h-32 bg-slate-900 rounded-lg border border-slate-700 p-4">
                <p className="text-slate-500 text-sm leading-relaxed">
                  Paste your retrospective notes, team feedback, and sprint
                  observations here...
                </p>
              </div>
              <div className="flex justify-center">
                <Sparkles className="w-6 h-6 text-blue-400 animate-bounce" />
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-linear-to-r from-green-500/30 to-emerald-500/30 rounded border border-green-500/30"></div>
                <div className="h-4 bg-linear-to-r from-red-500/30 to-rose-500/30 rounded border border-red-500/30"></div>
                <div className="h-4 bg-linear-to-r from-purple-500/30 to-indigo-500/30 rounded border border-purple-500/30"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
