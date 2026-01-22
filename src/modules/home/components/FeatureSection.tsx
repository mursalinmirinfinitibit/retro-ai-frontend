import { Zap, Brain, BarChart3, CheckCircle, TrendingUp } from "lucide-react";

const FeatureSection = () => {
  return (
    <section className="max-w-360 mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h2 className="text-4xl font-bold text-white text-center mb-12">
        Powerful Retro Analysis Features
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            icon: Brain,
            title: "AI Analysis",
            description:
              "Automatically analyze team sentiment and extract key insights from raw notes",
          },
          {
            icon: TrendingUp,
            title: "Sentiment Tracking",
            description:
              "Monitor team morale across sprints with sentiment scoring and trends",
          },
          {
            icon: CheckCircle,
            title: "Action Items",
            description:
              "Automatically extract and assign action items with ownership tracking",
          },
          {
            icon: BarChart3,
            title: "Theme Detection",
            description:
              "Identify recurring themes across sprints (communication, velocity, tooling)",
          },
          {
            icon: Zap,
            title: "Instant Results",
            description:
              "Get comprehensive analysis in seconds, not hours of manual review",
          },
          {
            icon: TrendingUp,
            title: "Sprint History",
            description:
              "Build a searchable archive of all retros with filtering and comparison",
          },
        ].map((feature, idx) => (
          <div
            key={idx}
            className="bg-linear-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-6 hover:border-slate-600 transition-colors"
          >
            <feature.icon className="w-8 h-8 text-blue-400 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              {feature.title}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;
