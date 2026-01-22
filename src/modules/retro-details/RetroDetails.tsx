"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Calendar,
  Users,
  TrendingUp,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Tag,
  Zap,
  Edit,
  Loader,
} from "lucide-react";
import { useParams } from "next/navigation";
import Link from "next/link";

interface ActionItem {
  id?: string;
  description: string;
  owner: string | null;
  status: "pending" | "in_progress" | "done";
}

interface RetroDetail {
  id: string;
  sprint_name: string;
  team_name: string;
  start_date: string;
  end_date: string;
  summary: string;
  positives: string[];
  negatives: string[];
  themes: string[];
  sentiment_score: number;
  action_items: ActionItem[];
  created_at: string;
}

// Mock data for demo
const mockRetroDetail: RetroDetail = {
  id: "retro-1",
  sprint_name: "Sprint 24",
  team_name: "Frontend Team",
  start_date: "2025-01-06",
  end_date: "2025-01-20",
  summary:
    "Sprint 24 was a productive period with solid progress on UI component refactoring. The team successfully delivered 12 story points and improved code quality. However, there were some challenges with API integration delays and design review cycles that slightly impacted velocity. Strong collaboration within the team, but external dependencies caused some friction. Looking ahead, we should focus on improving communication around blockers and establishing clearer design approval workflows.",
  positives: [
    "Great UI component library improvements",
    "Strong team collaboration and pair programming",
    "Efficient code reviews and knowledge sharing",
    "Good testing practices and coverage",
    "Delivered on sprint goals",
  ],
  negatives: [
    "API integration took longer than expected",
    "Design approval process was slow",
    "Some documentation gaps",
    "Testing environment issues",
  ],
  themes: [
    "Communication",
    "Testing",
    "Design Process",
    "Documentation",
    "Team Collaboration",
  ],
  sentiment_score: 0.68,
  action_items: [
    {
      id: "action-1",
      description: "Set up automated API integration testing",
      owner: null,
      status: "pending",
    },
    {
      id: "action-2",
      description: "Establish design approval SLA (24-hour turnaround)",
      owner: "Sarah Chen",
      status: "in_progress",
    },
    {
      id: "action-3",
      description: "Create component documentation template",
      owner: null,
      status: "pending",
    },
    {
      id: "action-4",
      description: "Schedule knowledge sharing sessions on testing patterns",
      owner: "Mike Johnson",
      status: "done",
    },
    {
      id: "action-5",
      description: "Improve staging environment stability",
      owner: null,
      status: "pending",
    },
  ],
  created_at: "2025-01-20",
};
const RetroDetails = () => {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [retro, setRetro] = useState<RetroDetail | null>(mockRetroDetail);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // TODO: Replace with API call to fetch retro details
    // const fetchRetro = async () => {
    //   try {
    //     const response = await fetch(`/api/retro/${id}`);
    //     const data = await response.json();
    //     setRetro(data);
    //   } catch (error) {
    //     console.error("Error fetching retro:", error);
    //   } finally {
    //     setIsLoading(false);
    //   }
    // };
    // fetchRetro();
    // For now, use mock data
    // setRetro(mockRetroDetail);
    // setIsLoading(false);
  }, [id]);

  const handleActionItemStatusChange = async (
    actionId: string,
    newStatus: ActionItem["status"],
  ) => {
    try {
      // TODO: Replace with API call
      // await fetch(`/api/action/${actionId}`, {
      //   method: "PATCH",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ status: newStatus }),
      // });

      setRetro(
        (prev) =>
          prev && {
            ...prev,
            action_items: prev.action_items.map((item) =>
              item.id === actionId ? { ...item, status: newStatus } : item,
            ),
          },
      );
    } catch (error) {
      console.error("Error updating action item:", error);
    }
  };

  const getSentimentColor = (score: number) => {
    if (score >= 0.7)
      return "bg-green-500/20 text-green-300 border-green-500/30";
    if (score >= 0.5)
      return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
    return "bg-red-500/20 text-red-300 border-red-500/30";
  };

  const getSentimentLabel = (score: number) => {
    if (score >= 0.7) return "Positive";
    if (score >= 0.5) return "Neutral";
    return "Negative";
  };

  const getActionStatusColor = (status: string) => {
    switch (status) {
      case "done":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      case "in_progress":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      default:
        return "bg-slate-700/50 text-slate-300 border-slate-600";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-8 h-8 text-blue-400 animate-spin mx-auto mb-4" />
          <p className="text-slate-300">Loading retrospective...</p>
        </div>
      </div>
    );
  }

  if (!retro) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <p className="text-slate-300">Retrospective not found</p>
          <Link href="/dashboard" className="mt-4 inline-block">
            <Button>Return to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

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
      <div className="max-w-300 mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <h1 className="text-4xl font-bold text-white">
              {retro.sprint_name}
            </h1>
            <div
              className={`px-4 py-2 rounded-full text-sm font-semibold border ${getSentimentColor(retro.sentiment_score)}`}
            >
              {getSentimentLabel(retro.sentiment_score)}
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-slate-400">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{retro.team_name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>
                {retro.start_date} to {retro.end_date}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span>
                Sentiment: {(retro.sentiment_score * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        </div>

        {/* Summary Section */}
        <div className="bg-linear-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold text-white mb-4">Summary</h2>
          <p className="text-slate-300 leading-relaxed">{retro.summary}</p>
        </div>

        {/* Positives and Negatives Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Positives */}
          <div className="bg-linear-to-br from-green-900/20 to-emerald-900/20 border border-green-500/30 rounded-xl p-8">
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <h2 className="text-2xl font-semibold text-white">Positives</h2>
            </div>
            <ul className="space-y-3">
              {retro.positives.map((positive, idx) => (
                <li key={idx} className="flex gap-3 text-green-200">
                  <span className="text-green-400 shrink-0">✓</span>
                  <span>{positive}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Negatives */}
          <div className="bg-linear-to-br from-red-900/20 to-rose-900/20 border border-red-500/30 rounded-xl p-8">
            <div className="flex items-center gap-2 mb-6">
              <AlertCircle className="w-6 h-6 text-red-400" />
              <h2 className="text-2xl font-semibold text-white">Challenges</h2>
            </div>
            <ul className="space-y-3">
              {retro.negatives.map((negative, idx) => (
                <li key={idx} className="flex gap-3 text-red-200">
                  <span className="text-red-400 shrink-0">!</span>
                  <span>{negative}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Themes Section */}
        <div className="bg-linear-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-8 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Tag className="w-6 h-6 text-blue-400" />
            <h2 className="text-2xl font-semibold text-white">Key Themes</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {retro.themes.map((theme, idx) => (
              <div
                key={idx}
                className="px-4 py-2 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-sm font-medium"
              >
                {theme}
              </div>
            ))}
          </div>
        </div>

        {/* Action Items Section */}
        <div className="bg-linear-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-8">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="w-6 h-6 text-yellow-400" />
            <h2 className="text-2xl font-semibold text-white">
              Action Items ({retro.action_items.length})
            </h2>
          </div>

          <div className="space-y-4">
            {retro.action_items.map((item, idx) => (
              <div
                key={item.id || idx}
                className="bg-slate-900/50 border border-slate-600 rounded-lg p-6 hover:border-slate-500 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-white font-medium mb-3">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-3 text-sm">
                      {item.owner && (
                        <div className="px-3 py-1 rounded-full bg-slate-800 border border-slate-600 text-slate-300">
                          Owner: {item.owner}
                        </div>
                      )}
                      <select
                        value={item.status}
                        onChange={(e) =>
                          handleActionItemStatusChange(
                            item.id || "",
                            e.target.value as ActionItem["status"],
                          )
                        }
                        className={`px-3 py-1 rounded-full border font-medium text-sm cursor-pointer ${getActionStatusColor(item.status)} bg-transparent`}
                      >
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="done">Done</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-end mt-12">
          <Button
            variant="outline"
                className="border-slate-600 text-slate-300 cursor-pointer bg-slate-800 hover:bg-slate-800 hover:text-slate-400"
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
          <Button className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0">
            Export as PDF
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RetroDetails;
