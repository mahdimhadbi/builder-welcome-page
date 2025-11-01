import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Network, Zap, ExternalLink, Maximize, Minimize } from "lucide-react";
import { useState } from "react";

const projectInfo = {
  "quick-access": {
    name: "Quick access",
    icon: "⚡",
    description:
      "Quick reference guide for frequently used tools and resources.",
    gettingStarted: "https://example.com/quick-access/getting-started",
    dashy: "example.quick-access",
    guacamole: "example.quick-access",
    sections: {
      documentation: "https://example.com/quick-access/documentation",
      configuration: "https://example.com/quick-access/configuration",
      troubleshooting: "https://example.com/quick-access/troubleshooting",
      bestPractices: "https://example.com/quick-access/best-practices",
    },
  },
  "wired-technology": {
    name: "Wired Technology",
    icon: "🔌",
    description:
      "Comprehensive guide to wired network technology, implementation, and troubleshooting.",
    gettingStarted: "https://example.com/wired-technology/getting-started",
    dashy: "http://172.17.2.170:8081/",
    guacamole: "http://172.17.2.170:9066/guacamole/",
    sections: {
      documentation: "https://example.com/wired-technology/documentation",
      configuration: "https://example.com/wired-technology/configuration",
      troubleshooting: "https://example.com/wired-technology/troubleshooting",
      bestPractices: "https://example.com/wired-technology/best-practices",
    },
  },
  "advanced-wired": {
    name: "Advanced Wired Technology",
    icon: "🔌✨",
    description:
      "Advanced topics in wired networking including security, optimization, and enterprise solutions.",
    gettingStarted: "http://172.17.2.170:8080/home/advanced-wired-technology",
    dashy: "http://172.17.2.170:8082/",
    guacamole: "http://172.17.2.170:9068/guacamole/#/",
    sections: {
      documentation: "https://example.com/advanced-wired/documentation",
      configuration: "https://example.com/advanced-wired/configuration",
      troubleshooting: "https://example.com/advanced-wired/troubleshooting",
      bestPractices: "https://example.com/advanced-wired/best-practices",
    },
  },
  "wireless-iap": {
    name: "Wireless IAP",
    icon: "📡",
    description:
      "Information Access Point (IAP) configuration and deployment guides.",
    gettingStarted: "http://172.17.2.170:8080/home/wireless-iap",
    dashy: "http://172.17.2.170:8083/",
    guacamole: "http://172.17.2.170:9070/guacamole/#/",
    sections: {
      documentation: "https://example.com/wireless-iap/documentation",
      configuration: "https://example.com/wireless-iap/configuration",
      troubleshooting: "https://example.com/wireless-iap/troubleshooting",
      bestPractices: "https://example.com/wireless-iap/best-practices",
    },
  },
  "wireless-aos": {
    name: "Wireless AOS",
    icon: "☁️",
    description:
      "Aruba Operating System (AOS) documentation for wireless controllers and access points.",
    gettingStarted: "https://example.com/wireless-aos/getting-started",
    dashy: "http://172.17.2.170:8084/",
    guacamole: "http://172.17.2.170:9069/guacamole/#/",
    sections: {
      documentation: "https://example.com/wireless-aos/documentation",
      configuration: "https://example.com/wireless-aos/configuration",
      troubleshooting: "https://example.com/wireless-aos/troubleshooting",
      bestPractices: "https://example.com/wireless-aos/best-practices",
    },
  },
  clearpass: {
    name: "Clearpass",
    icon: "🔐",
    description:
      "Network Access Control and policy management using Clearpass solution.",
    gettingStarted: "https://example.com/clearpass/getting-started",
    dashy: "http://172.17.2.170:8080/",
    guacamole: "http://172.17.2.153:8080/guacamole/#/",
    sections: {
      documentation: "https://example.com/clearpass/documentation",
      configuration: "https://example.com/clearpass/configuration",
      troubleshooting: "https://example.com/clearpass/troubleshooting",
      bestPractices: "https://example.com/clearpass/best-practices",
    },
  },
};

export default function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<"topology" | "quickaccess">(
    "topology"
  );
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showDocumentation, setShowDocumentation] = useState(false);

  const project = projectInfo[projectId as keyof typeof projectInfo];

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#11181F] via-[#0f1823] to-[#0a0f18] flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-4">
            Project not found
          </h1>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors duration-300"
          >
            Back to home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#11181F] via-[#0f1823] to-[#0a0f18] relative overflow-hidden">
      {/* Static background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full mix-blend-screen filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full mix-blend-screen filter blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="border-b border-white/10 bg-white/5 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-300"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">{project.name}</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            <div className="backdrop-blur-xl bg-white/12 rounded-2xl p-8 border border-white/15 mb-8 hover:bg-white/15 transition-all duration-300">
              <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                {project.description}
              </p>
              {project.dashy && project.guacamole ? (
                <div className="space-y-4">
                  <div className="space-y-4 mb-6">
                    {/* Main View Toggle */}
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setActiveView("topology")}
                          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                            activeView === "topology"
                              ? "bg-green-500/20 border border-green-400/50 text-green-300"
                              : "bg-white/12 border border-white/15 text-white hover:bg-white/15"
                          }`}
                        >
                          <Network className="w-4 h-4" />
                          Topology View
                        </button>
                        <button
                          onClick={() => window.open(project.guacamole, "_blank")}
                          className="flex items-center gap-2 px-4 py-3 rounded-lg font-semibold bg-white/12 border border-white/15 text-white hover:bg-white/15 hover:border-green-400/50 transition-all duration-300 text-xs"
                          title="Open Topology View in new tab"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Open
                        </button>
                      </div>

                      <div className="w-px h-8 bg-white/10"></div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => setActiveView("quickaccess")}
                          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                            activeView === "quickaccess"
                              ? "bg-green-500/20 border border-green-400/50 text-green-300"
                              : "bg-white/12 border border-white/15 text-white hover:bg-white/15"
                          }`}
                        >
                          <Zap className="w-4 h-4" />
                          Quick Access
                        </button>
                        <button
                          onClick={() => window.open(project.dashy, "_blank")}
                          className="flex items-center gap-2 px-4 py-3 rounded-lg font-semibold bg-white/12 border border-white/15 text-white hover:bg-white/15 hover:border-green-400/50 transition-all duration-300 text-xs"
                          title="Open Quick Access in new tab"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Open
                        </button>
                      </div>

                      <div className="w-px h-8 bg-white/10"></div>

                      <button
                        onClick={() => setIsFullscreen(!isFullscreen)}
                        className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold bg-white/12 border border-white/15 text-white hover:bg-white/15 hover:border-green-400/50 transition-all duration-300"
                        title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
                      >
                        {isFullscreen ? (
                          <Minimize className="w-4 h-4" />
                        ) : (
                          <Maximize className="w-4 h-4" />
                        )}
                        <span className="text-sm">Fullscreen</span>
                      </button>
                    </div>

                    {/* Hint text */}
                    <div className="text-xs text-slate-400">
                      Toggle between views • Open in new tab for full control • Expand to fullscreen
                    </div>
                  </div>

                  {!isFullscreen && (
                    <div className="relative w-full h-[600px] rounded-lg border border-white/15 overflow-hidden bg-black/20">
                      {activeView === "topology" && (
                        <iframe
                          src={project.guacamole}
                          className="w-full h-full border-0 origin-top-left"
                          style={{ zoom: "50%" }}
                          title="Topology View"
                          allow="clipboard-read; clipboard-write"
                        />
                      )}
                      {activeView === "quickaccess" && (
                        <iframe
                          src={project.dashy}
                          className="w-full h-full border-0 origin-top-left"
                          style={{ zoom: "50%" }}
                          title="Quick Access Dashboard"
                        />
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  href={project.gettingStarted}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-white/12 hover:bg-white/15 backdrop-blur-xl rounded-lg p-6 border border-white/15 hover:border-green-400/50 transition-all duration-300 text-left group"
                >
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-green-300 transition-colors duration-300">
                    Getting Started
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Continue prompting to add more content and details for this
                    project. You can ask for documentation, guides, tutorials, or
                    any other information you need.
                  </p>
                </a>
              )}
            </div>

            {/* Sections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* DOCUMENTATION CARD - Links to project.sections.documentation URL */}
              <a
                href={project.sections.documentation}
                target="_blank"
                rel="noopener noreferrer"
                className="backdrop-blur-xl bg-white/12 rounded-2xl p-6 border border-white/15 hover:bg-white/15 hover:border-green-400/50 transition-all duration-300 block cursor-pointer"
              >
                <h3 className="text-lg font-semibold text-white mb-2">
                  Documentation
                </h3>
                <p className="text-slate-400 text-sm">
                  Detailed documentation and technical references
                </p>
              </a>

              {/* CONFIGURATION GUIDES CARD - Links to project.sections.configuration URL */}
              <a
                href={project.sections.configuration}
                target="_blank"
                rel="noopener noreferrer"
                className="backdrop-blur-xl bg-white/12 rounded-2xl p-6 border border-white/15 hover:bg-white/15 hover:border-green-400/50 transition-all duration-300 block cursor-pointer"
              >
                <h3 className="text-lg font-semibold text-white mb-2">
                  Configuration Guides
                </h3>
                <p className="text-slate-400 text-sm">
                  Step-by-step setup and configuration instructions
                </p>
              </a>

              {/* TROUBLESHOOTING CARD - Links to project.sections.troubleshooting URL */}
              <a
                href={project.sections.troubleshooting}
                target="_blank"
                rel="noopener noreferrer"
                className="backdrop-blur-xl bg-white/12 rounded-2xl p-6 border border-white/15 hover:bg-white/15 hover:border-green-400/50 transition-all duration-300 block cursor-pointer"
              >
                <h3 className="text-lg font-semibold text-white mb-2">
                  Troubleshooting
                </h3>
                <p className="text-slate-400 text-sm">
                  Common issues and solutions
                </p>
              </a>

              {/* BEST PRACTICES CARD - Links to project.sections.bestPractices URL */}
              <a
                href={project.sections.bestPractices}
                target="_blank"
                rel="noopener noreferrer"
                className="backdrop-blur-xl bg-white/12 rounded-2xl p-6 border border-white/15 hover:bg-white/15 hover:border-green-400/50 transition-all duration-300 block cursor-pointer"
              >
                <h3 className="text-lg font-semibold text-white mb-2">
                  Best Practices
                </h3>
                <p className="text-slate-400 text-sm">
                  Industry standards and optimization tips
                </p>
              </a>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="backdrop-blur-xl bg-white/12 rounded-2xl p-6 border border-white/15 sticky top-20 hover:bg-white/15 transition-all duration-300">
              <h3 className="text-lg font-semibold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-green-400 hover:text-green-300 transition-colors duration-300 text-sm"
                  >
                    → Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-green-400 hover:text-green-300 transition-colors duration-300 text-sm"
                  >
                    → Configuration
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-green-400 hover:text-green-300 transition-colors duration-300 text-sm"
                  >
                    → Support
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-green-400 hover:text-green-300 transition-colors duration-300 text-sm"
                  >
                    → Resources
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Iframe */}
      {isFullscreen && (
        <div className="fixed inset-0 w-screen h-screen z-50 bg-black overflow-hidden">
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 z-[60] flex items-center gap-2 px-4 py-3 rounded-lg font-semibold bg-white/12 border border-white/15 text-white hover:bg-white/15 hover:border-green-400/50 transition-all duration-300"
            title="Exit fullscreen"
          >
            <Minimize className="w-4 h-4" />
            <span className="text-sm">Exit</span>
          </button>
          {activeView === "topology" && (
            <iframe
              src={project.guacamole}
              className="w-full h-full border-0"
              title="Topology View"
              allow="clipboard-read; clipboard-write"
            />
          )}
          {activeView === "quickaccess" && (
            <iframe
              src={project.dashy}
              className="w-full h-full border-0"
              title="Quick Access Dashboard"
            />
          )}
        </div>
      )}
    </div>
  );
}
