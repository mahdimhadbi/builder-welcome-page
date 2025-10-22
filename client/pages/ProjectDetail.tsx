import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const projectInfo = {
  "aruba-tn-lab": {
    name: "Aruba TN lab Documentation",
    icon: "📚",
    description:
      "Complete documentation for Aruba TN lab environment including setup, configuration, and best practices.",
  },
  "quick-access": {
    name: "Quick access",
    icon: "⚡",
    description:
      "Quick reference guide for frequently used tools and resources.",
  },
  "wired-technology": {
    name: "Wired Technology",
    icon: "🔌",
    description:
      "Comprehensive guide to wired network technology, implementation, and troubleshooting.",
  },
  "advanced-wired": {
    name: "Advanced Wired Technology",
    icon: "🔌✨",
    description:
      "Advanced topics in wired networking including security, optimization, and enterprise solutions.",
  },
  "wireless-iap": {
    name: "Wireless IAP",
    icon: "📡",
    description:
      "Information Access Point (IAP) configuration and deployment guides.",
  },
  "wireless-aos": {
    name: "Wireless AOS",
    icon: "☁️",
    description:
      "Aruba Operating System (AOS) documentation for wireless controllers and access points.",
  },
  clearpass: {
    name: "Clearpass",
    icon: "🔐",
    description:
      "Network Access Control and policy management using Clearpass solution.",
  },
};

export default function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  const project = projectInfo[projectId as keyof typeof projectInfo];

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">
            Project not found
          </h1>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors duration-300"
          >
            Back to home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors duration-300"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{project.icon}</span>
            <h1 className="text-2xl font-bold text-white">{project.name}</h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg p-8 border border-slate-600 mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                {project.description}
              </p>
              <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-600">
                <h3 className="text-lg font-semibold text-white mb-3">
                  Getting Started
                </h3>
                <p className="text-slate-400 text-sm">
                  Continue prompting to add more content and details for this
                  project. You can ask for documentation, guides, tutorials, or
                  any other information you need.
                </p>
              </div>
            </div>

            {/* Sections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg p-6 border border-slate-600 hover:border-cyan-400 transition-colors duration-300">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Documentation
                </h3>
                <p className="text-slate-400 text-sm">
                  Detailed documentation and technical references
                </p>
              </div>
              <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg p-6 border border-slate-600 hover:border-cyan-400 transition-colors duration-300">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Configuration Guides
                </h3>
                <p className="text-slate-400 text-sm">
                  Step-by-step setup and configuration instructions
                </p>
              </div>
              <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg p-6 border border-slate-600 hover:border-cyan-400 transition-colors duration-300">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Troubleshooting
                </h3>
                <p className="text-slate-400 text-sm">
                  Common issues and solutions
                </p>
              </div>
              <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg p-6 border border-slate-600 hover:border-cyan-400 transition-colors duration-300">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Best Practices
                </h3>
                <p className="text-slate-400 text-sm">
                  Industry standards and optimization tips
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg p-6 border border-slate-600 sticky top-20">
              <h3 className="text-lg font-semibold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 text-sm"
                  >
                    → Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 text-sm"
                  >
                    → Configuration
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 text-sm"
                  >
                    → Support
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 text-sm"
                  >
                    → Resources
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
