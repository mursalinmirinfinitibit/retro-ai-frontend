"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, ArrowLeft, Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface FormData {
  sprint_name: string;
  team_name: string;
  start_date: string;
  end_date: string;
  notes: string;
}

const NewRetro = () => {
  const router = useRouter();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    sprint_name: "",
    team_name: "",
    start_date: "",
    end_date: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form
    if (
      !formData.sprint_name ||
      !formData.team_name ||
      !formData.start_date ||
      !formData.end_date ||
      !formData.notes
    ) {
      alert("Please fill in all fields");
      return;
    }

    setIsAnalyzing(true);

    try {
      // Call the analyze endpoint
      const response = await fetch("/api/retro/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          notes: formData.notes,
          sprint_name: formData.sprint_name,
          start_date: formData.start_date,
          end_date: formData.end_date,
          team_name: formData.team_name,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze retro");
      }

      const analysisResult = await response.json();

      // Save the retro with analysis results
      const saveResponse = await fetch("/api/retro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sprint_name: formData.sprint_name,
          team_name: formData.team_name,
          start_date: formData.start_date,
          end_date: formData.end_date,
          summary: analysisResult.summary,
          positives: analysisResult.positives,
          negatives: analysisResult.negatives,
          themes: analysisResult.themes,
          sentiment_score: analysisResult.sentiment_score,
          action_items: analysisResult.action_items || [],
        }),
      });

      if (!saveResponse.ok) {
        throw new Error("Failed to save retro");
      }

      const savedRetro = await saveResponse.json();
      // Navigate to retro details page
      router.push(`/retro/${savedRetro.id}`);
    } catch (error) {
      console.error("Error analyzing retro:", error);
      alert("Failed to analyze retro. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-700/50 bg-slate-900/95 backdrop-blur">
        <div className="max-w-360 mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-white">RetroAI</span>
          </div>
          <Link href="/dashboard">
            <Button
              variant="outline"
              className="border-slate-600 text-slate-300 cursor-pointer bg-slate-800 hover:bg-slate-800 hover:text-slate-400"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-295 mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            New Sprint Retrospective
          </h1>
          <p className="text-lg text-slate-400">
            Enter your sprint details and paste your retrospective notes for AI
            analysis
          </p>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-8">
          {/* Sprint Details Section */}
          <div className="bg-linear-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-8">
            <h2 className="text-2xl font-semibold text-white mb-6">
              Sprint Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Sprint Name *
                </label>
                <Input
                  type="text"
                  name="sprint_name"
                  placeholder="e.g., Sprint 24"
                  value={formData.sprint_name}
                  onChange={handleChange}
                  className="bg-slate-900 border-slate-700 text-white placeholder-slate-500"
                  disabled={isAnalyzing}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Team Name *
                </label>
                <Input
                  type="text"
                  name="team_name"
                  placeholder="e.g., Frontend Team"
                  value={formData.team_name}
                  onChange={handleChange}
                  className="bg-slate-900 border-slate-700 text-white placeholder-slate-500"
                  disabled={isAnalyzing}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Start Date *
                </label>
                <Input
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  className="bg-slate-900 border-slate-700 text-white"
                  disabled={isAnalyzing}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  End Date *
                </label>
                <Input
                  type="date"
                  name="end_date"
                  value={formData.end_date}
                  onChange={handleChange}
                  className="bg-slate-900 border-slate-700 text-white"
                  disabled={isAnalyzing}
                />
              </div>
            </div>
          </div>

          {/* Notes Section */}
          <div className="bg-linear-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-8">
            <h2 className="text-2xl font-semibold text-white mb-6">
              Retrospective Notes
            </h2>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Paste your sprint notes here *
              </label>
              <p className="text-xs text-slate-500 mb-4">
                Include team feedback, achievements, challenges, blockers, and
                suggestions for improvement. The more detail, the better the
                analysis.
              </p>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Paste your sprint retrospective notes here...

                Example:
                - Team delivered 12 story points
                - Good collaboration between frontend and backend
                - Deployment process was slower than expected
                - Need to improve communication about blockers
                - CI/CD improvements would help velocity"
                className="w-full h-64 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-600 p-4 font-mono text-sm resize-none focus:border-blue-500 focus:outline-none transition-colors"
                disabled={isAnalyzing}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-end">
            <Link href="/dashboard">
              <Button
                type="button"
                variant="outline"
                className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-800"
                disabled={isAnalyzing}
              >
                Cancel
              </Button>
            </Link>

            <Button
              type="submit"
              disabled={isAnalyzing}
              className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 gap-2 px-6 cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Analyze Sprint
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Info Box */}
        <div className="mt-12 bg-blue-500/10 border border-blue-500/30 rounded-xl p-6">
          <h3 className="font-semibold text-blue-300 mb-2">
            💡 Tip: How to get the best analysis
          </h3>
          <ul className="text-blue-200 text-sm space-y-1">
            <li>
              {`• Include specific examples of what went well and what didn't`}
            </li>
            <li>
              • Mention team feedback and individual observations they shared
            </li>
            <li>
              • Note any blocking issues or dependencies that affected work
            </li>
            <li>• Include velocity metrics and scope changes</li>
            <li>
              • Be honest about challenges - AI analysis thrives on real data
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NewRetro;
