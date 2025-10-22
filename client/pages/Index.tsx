import { useNavigate } from "react-router-dom";

const projects = [
  {
    id: "aruba-tn-lab",
    name: "Aruba TN lab Documentation",
    icon: "📚",
  },
  {
    id: "quick-access",
    name: "Quick access",
    icon: "⚡",
  },
  {
    id: "wired-technology",
    name: "Wired Technology",
    icon: "🔌",
  },
  {
    id: "advanced-wired",
    name: "Advanced Wired Technology",
    icon: "🔌✨",
  },
  {
    id: "wireless-iap",
    name: "Wireless IAP",
    icon: "📡",
  },
  {
    id: "wireless-aos",
    name: "Wireless AOS",
    icon: "☁️",
  },
  {
    id: "clearpass",
    name: "Clearpass",
    icon: "🔐",
  },
];

export default function Index() {
  const navigate = useNavigate();

  const handleProjectClick = (projectId: string) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col items-center justify-center px-4 py-16">
      <div className="text-center w-full max-w-4xl">
        {/* Logo Section */}
        <div className="mb-16">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2Fe38be570c9fa4db4bf5ac93e31effdc0%2Fe55c875be05548bd94b0c383c113b044?format=webp&width=800"
            alt="HPE Logo"
            className="h-24 mx-auto mb-4 drop-shadow-lg"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Welcome
          </h1>
          <p className="text-lg text-slate-300">
            Select a project to get started
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => handleProjectClick(project.id)}
              className="group relative overflow-hidden rounded-lg bg-gradient-to-br from-slate-800 to-slate-700 p-6 transition-all duration-300 hover:from-cyan-500 hover:to-blue-500 hover:shadow-2xl hover:shadow-cyan-500/50 cursor-pointer border border-slate-700 hover:border-cyan-400"
            >
              <div className="relative z-10 flex flex-col items-center justify-center h-32">
                <span className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {project.icon}
                </span>
                <h3 className="text-sm md:text-base font-semibold text-white group-hover:text-slate-900 transition-colors duration-300">
                  {project.name}
                </h3>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/0 to-blue-500/0 group-hover:from-cyan-400/20 group-hover:to-blue-500/20 transition-all duration-300"></div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
