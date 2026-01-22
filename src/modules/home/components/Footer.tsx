import { Sparkles } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-700 bg-slate-900/50 py-8 mt-20">
      <div className="max-w-360 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <span className="text-white font-semibold">RetroAI</span>
          </div>
          <p className="text-slate-400 text-sm">
            © 2025 RetroAI. Powered by AI for better sprint retrospectives.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
