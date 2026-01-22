"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  Filter,
  Plus,
  Sparkles,
  Calendar,
  Users,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

interface RetroItem {
  id: string;
  sprint_name: string;
  team_name: string;
  start_date: string;
  end_date: string;
  summary: string;
  sentiment_score: number;
  created_at: string;
  action_items_count: number;
}

// Mock data - will be replaced with API calls
const mockRetros: RetroItem[] = [
  {
    id: "retro-1",
    sprint_name: "Sprint 24",
    team_name: "Frontend Team",
    start_date: "2025-01-06",
    end_date: "2025-01-20",
    summary:
      "Good progress on UI components. Some blockers with API integration and design reviews slowing down velocity.",
    sentiment_score: 0.68,
    created_at: "2025-01-20",
    action_items_count: 5,
  },
  {
    id: "retro-2",
    sprint_name: "Sprint 23",
    team_name: "Backend Team",
    start_date: "2024-12-23",
    end_date: "2025-01-06",
    summary:
      "Strong sprint with database optimization completed ahead of schedule. Team collaboration improved significantly.",
    sentiment_score: 0.82,
    created_at: "2025-01-06",
    action_items_count: 3,
  },
  {
    id: "retro-3",
    sprint_name: "Sprint 22",
    team_name: "Full Stack",
    start_date: "2024-12-09",
    end_date: "2024-12-23",
    summary:
      "Challenging sprint with unexpected infrastructure issues. Good learning outcomes but timeline slipped.",
    sentiment_score: 0.45,
    created_at: "2024-12-23",
    action_items_count: 7,
  },
];

const Dashboard = () => {
  const [searchTeam, setSearchTeam] = useState("");
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  const filteredRetros = mockRetros.filter((retro) => {
    if (
      searchTeam &&
      !retro.team_name.toLowerCase().includes(searchTeam.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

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
          <Link href="/retro/create">
            <Button className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0 gap-2 cursor-pointer">
              <Plus className="w-4 h-4" />
              New Analysis
            </Button>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-360 mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">
            Sprint Retrospectives
          </h1>
          <p className="text-lg text-slate-400">
            Manage and analyze your sprint retros with AI-powered insights
          </p>
        </div>

        {/* Filters */}
        <div className="bg-linear-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-slate-400" />
            <h2 className="text-lg font-semibold text-white">Filters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Team Name
              </label>
              <Input
                placeholder="Search team..."
                value={searchTeam}
                onChange={(e) => setSearchTeam(e.target.value)}
                className="bg-slate-900 border-slate-700 text-white placeholder-slate-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                From Date
              </label>
              <Input
                type="date"
                value={dateRange.from}
                onChange={(e) =>
                  setDateRange({ ...dateRange, from: e.target.value })
                }
                className="bg-slate-900 border-slate-700 text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                To Date
              </label>
              <Input
                type="date"
                value={dateRange.to}
                onChange={(e) =>
                  setDateRange({ ...dateRange, to: e.target.value })
                }
                className="bg-slate-900 border-slate-700 text-white"
              />
            </div>
          </div>
        </div>

        {/* Retro List */}
        {filteredRetros.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 mb-4">No retrospectives found</p>
            <Link href="/retro/create">
              <Button className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-0">
                Create First Analysis
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col space-y-4">
            {filteredRetros.map((retro) => (
              <Link key={retro.id} href={`/retro/${retro.id}`}>
                <div className="bg-linear-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-6 hover:border-slate-600 transition-all hover:shadow-lg hover:shadow-blue-500/10 cursor-pointer group">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-white group-hover:text-blue-300 transition-colors">
                          {retro.sprint_name}
                        </h3>
                        <div
                          className={`px-3 py-1 rounded-full text-xs font-semibold border ${getSentimentColor(retro.sentiment_score)}`}
                        >
                          {getSentimentLabel(retro.sentiment_score)}
                        </div>
                      </div>

                      <p className="text-slate-400 text-sm mb-3 line-clamp-2">
                        {retro.summary}
                      </p>

                      <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{retro.team_name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{retro.start_date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          <span>{retro.action_items_count} action items</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right hidden sm:block">
                        <div className="text-xs text-slate-500 mb-1">
                          Sentiment Score
                        </div>
                        <div className="text-2xl font-bold text-blue-400">
                          {(retro.sentiment_score * 100).toFixed(0)}%
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-blue-400 transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
