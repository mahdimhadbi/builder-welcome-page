import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const projects = [
  {
    id: "quick-access",
    name: "Quick access",
  },
  {
    id: "wired-technology",
    name: "Wired Technology",
  },
  {
    id: "advanced-wired",
    name: "Advanced Wired Technology",
  },
  {
    id: "wireless-iap",
    name: "Wireless IAP",
  },
  {
    id: "wireless-aos",
    name: "Wireless AOS",
  },
  {
    id: "clearpass",
    name: "Clearpass",
  },
];

export default function Index() {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleProjectClick = (projectId: string) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#11181F] via-[#0f1823] to-[#0a0f18] flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full mix-blend-screen filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full mix-blend-screen filter blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        {/* Mouse-tracking glow */}
        <div
          className="absolute w-96 h-96 bg-green-500/15 rounded-full mix-blend-screen filter blur-3xl transition-all duration-100"
          style={{
            left: `${mousePos.x - 192}px`,
            top: `${mousePos.y - 192}px`,
            opacity: 0.6,
          }}
        ></div>
      </div>

      <div className="text-center w-full max-w-5xl relative z-10">
        {/* Logo Section */}
        <div className="mb-20">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2Fe38be570c9fa4db4bf5ac93e31effdc0%2Fe55c875be05548bd94b0c383c113b044?format=webp&width=800"
            alt="HPE Logo"
            className="h-24 mx-auto mb-6 drop-shadow-2xl"
          />
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent">
            Welcome
          </h1>
          <p className="text-lg text-slate-300">
            Select a project to explore
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {projects.map((project, index) => (
            <button
              key={project.id}
              onClick={() => handleProjectClick(project.id)}
              className="group relative overflow-hidden rounded-2xl backdrop-blur-xl p-8 transition-all duration-500 cursor-pointer border border-white/15 hover:border-green-400/60"
              style={{
                background: "rgba(17, 24, 31, 0.65)",
                animation: `slideUp 0.6s ease-out ${index * 0.1}s backwards`,
              }}
            >
              {/* Animated gradient border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-400/30 to-cyan-400/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Gradient glow on hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-br from-green-500 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-lg group-hover:blur-2xl transition-all duration-500 -z-10"></div>

              {/* Content */}
              <div className="relative z-10 flex flex-col items-center justify-center h-40">
                <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-green-300 transition-all duration-300 text-center">
                  {project.name}
                </h3>
              </div>

              {/* Subtle shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/15 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12 group-hover:translate-x-full" style={{ animation: "shimmer 2s infinite" }}></div>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
