import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Network, Zap, ExternalLink, Maximize, Minimize } from "lucide-react";
import { useState } from "react";

const getProjectDocumentation = (projectId: string) => {
  const docs: Record<string, { title: string; sections: Array<{ heading: string; content: string }> }> = {
    "wired-technology": {
      title: "Wired Technology Project",
      sections: [
        {
          heading: "Overview",
          content:
            "The Wired Technology project contains different Aruba/HPE switches with various Operating Systems. It is used primarily for technology training and interoperability testing between CX, PVOS, and Comware platforms. The project provides hands-on experience with VSX, IRF (for Comware switches), and VSF (for both Aruba OS and Aruba CX).",
        },
        {
          heading: "Network Architecture",
          content:
            "The project features 8325 switches, 5710 HPE switches, 2930M switches for stacking, and 6300M/6300F switches for core routing. All devices are interconnected with redundant links that are either administratively down or blocked by STP until needed.",
        },
        {
          heading: "Connection Methods",
          content:
            "Connect to all devices via Console port using Telnet/SSH. Device details and access information are documented in mRemoteNG under the 'Wired Technology' folder. All physical cables and DACs are connected according to the topology documentation.",
        },
        {
          heading: "Important Notes",
          content:
            "Be careful to avoid creating network loops. All redundant/stacking links are administratively down or blocked by STP until needed. Refer to the Device List for detailed connection information and transceiver specifications.",
        },
      ],
    },
    "advanced-wired": {
      title: "Advanced Wired Technology Project",
      sections: [
        {
          heading: "Overview",
          content:
            "The Advanced Wired Project contains an interconnected and redundant topology consisting of 8360, 6200F, 5140, 2930F, and 5940 switches. This topology closely matches the official ACSP/ACSX Certification Training architecture and is ideal for certification learning and complex issue reproduction.",
        },
        {
          heading: "Interoperability Focus",
          content:
            "This project is complementary to the Wired Technology Project with full interoperability connections between VSX and other OS variants including VSX-VSF CX, VSX-VSF PVOS, VSX-IRF, VSX Comware standalone, VSX-standalone CX, and VSX-Standalone PVOS.",
        },
        {
          heading: "Access Methods",
          content:
            "Connect to all devices via their Console port. Detailed access information is documented in the Device List and available in mRemoteNG under the 'Advanced Wired Project' folder for convenient connection management.",
        },
        {
          heading: "Network Configuration",
          content:
            "All physical cables and DACs are connected per the visible topology. Redundant/stacking links are either administratively down or blocked by STP. VLAN Trunk, VLAN 1 (Default None), VLAN 2 (MGMT), VLAN 3 (DATA), and VLAN 251 (MGMT Net) are configured.",
        },
      ],
    },
    clearpass: {
      title: "ClearPass Project",
      sections: [
        {
          heading: "Overview",
          content:
            "This project is inspired from Aruba ClearPass fundamental and essential training, intended primarily for the ClearPass team. It demonstrates network access control and policy management using ClearPass solution.",
        },
        {
          heading: "Network Connectivity",
          content:
            "VLAN 2 (172.17.2.x/24, GW 172.17.2.254) is used for connectivity from VM/Software to the lab network. Static IP addresses are reserved on the Assignments sheet. The project includes 2930F switches for POE support to APs.",
        },
        {
          heading: "Infrastructure",
          content:
            "The topology features Mobility Controllers (7210 and 7024), dedicated ClearPass servers (4 on version 6.9.0 and 4 on version 6.11.1), WiFi host client, and AD/DNS/DHCP servers. All components are connected to TOR1-VSF to reach the virtual environment.",
        },
        {
          heading: "System Access",
          content:
            "Find system details in the Device List (VMs tab). All devices can be accessed via their respective console ports or management interfaces documented in the project.",
        },
      ],
    },
    "wireless-aos": {
      title: "Wireless AOS Project",
      sections: [
        {
          heading: "Overview",
          content:
            "The Wireless AOS Project combines former Wireless L1/L2 and Training Projects. It contains a wireless topology with numerous MMs, Controllers, APs, wireless clients, and related software interconnected by PoE+ capable core switches. Designed for engineers working with wireless technology and customer issue reproduction.",
        },
        {
          heading: "Core Architecture",
          content:
            "Features a 5406Rzl2 switch (W-SW-1-AOS) at the core where Mobility Conductors and Controllers are directly connected. Provides PoE+ power to wireless APs and connects to virtual environment with dedicated ClearPass, Airwave, NPS, and DHCP servers.",
        },
        {
          heading: "VLAN Configuration",
          content:
            "VLAN 100-120 dedicated for this project. VLAN 2 for management connectivity. VLAN 1590 for simplified access to clients/servers. Specific VLAN assignments: MMs (100), Controllers 1-5 (101-105), APs (106-110), RAP (110), Clients (111-118), HW MM (119), Servers (120).",
        },
        {
          heading: "System Access",
          content:
            "Access systems via mRemoteNG under 'WLAN project - AOS' folder. Check Device List for IPs and SSH/RDP details. Standard lab credentials apply (note: some wireless devices use 'aruba123' instead of 'Aruba123!').",
        },
      ],
    },
    "wireless-iap": {
      title: "Wireless IAP Project",
      sections: [
        {
          heading: "Overview",
          content:
            "The Wireless IAP Project is designed for engineers working with wireless technology. It contains a wireless topology with multiple IAP Clusters, MMs, APs, wireless clients, and related software interconnected by PoE+ capable switches with Aruba Central integration.",
        },
        {
          heading: "Core Infrastructure",
          content:
            "Features a single 5406 Switch (W-sw-2-IAP) at the core where multiple IAPs are connected via module C. Connected to virtual environment with dedicated ClearPass, Airwave, NPS, and DHCP servers for comprehensive wireless management.",
        },
        {
          heading: "VLAN Configuration",
          content:
            "VLAN 30-40 dedicated for this project. Cluster 1 (8.10.x) on VLAN 30, Cluster 2 (8.11.x) on VLAN 31, Cluster 3 (8.6.x) on VLAN 32. DHCP configured in switch for VLANs 30-35, external DHCP (10.10.40.10) for VLANs 36-39. VLAN 40 reserved for ClearPass/Test Users.",
        },
        {
          heading: "System Access",
          content:
            "Access systems via mRemoteNG under 'WLAN project - IAP' folder. Check Device List for IPs and connection details. Wireless clients available with USB WLAN NICs passed through from ESX hosts.",
        },
      ],
    },
  };

  return docs[projectId] || null;
};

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
              {/* DOCUMENTATION CARD */}
              <button
                onClick={() => setShowDocumentation(!showDocumentation)}
                className="backdrop-blur-xl bg-white/12 rounded-2xl p-6 border border-white/15 hover:bg-white/15 hover:border-green-400/50 transition-all duration-300 cursor-pointer text-left"
              >
                <h3 className="text-lg font-semibold text-white mb-2">
                  Documentation
                </h3>
                <p className="text-slate-400 text-sm">
                  {showDocumentation ? "Hide project details" : "View detailed project documentation and architecture"}
                </p>
              </button>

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

        {/* Documentation Section */}
        {showDocumentation && getProjectDocumentation(projectId) && (
          <div className="mt-8 backdrop-blur-xl bg-white/12 rounded-2xl p-8 border border-white/15">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">
                {getProjectDocumentation(projectId)?.title}
              </h2>
              <button
                onClick={() => setShowDocumentation(false)}
                className="text-slate-400 hover:text-white transition-colors duration-300"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              {getProjectDocumentation(projectId)?.sections.map((section, idx) => (
                <div key={idx}>
                  <h3 className="text-xl font-semibold text-green-300 mb-3">
                    {section.heading}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    {section.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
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
