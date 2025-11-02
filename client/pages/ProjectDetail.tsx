import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Network,
  Zap,
  ExternalLink,
  Maximize,
  Minimize,
} from "lucide-react";
import { useState } from "react";

const TableComponent = ({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) => (
  <div className="overflow-x-auto border border-white/15 rounded-lg">
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-green-900/30 border-b border-white/15">
          {headers.map((header, i) => (
            <th
              key={i}
              className="px-4 py-3 text-left text-green-300 font-semibold"
            >
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-white/10 hover:bg-white/5">
            {row.map((cell, j) => (
              <td key={j} className="px-4 py-3 text-slate-300">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const getProjectDocumentation = (projectId: string) => {
  const docs: Record<
    string,
    {
      title: string;
      sections: Array<{ heading: string; content: string | React.ReactNode }>;
    }
  > = {
    "wired-technology": {
      title: "Wired Technology Project",
      sections: [
        {
          heading: "Overview",
          content:
            "The Wired technology contains different Aruba/HPE switches with different OS. It would be used mostly for technology training purposes but also can be used by engineers for interoperability testing purposes between CX/PVOS and Comware. The aim of this project is to gain practice on almost all wired supported technologies like VSX, IRF for Comware switches, VSF for both Aruba OS and Aruba CX.",
        },
        {
          heading: "Topology Diagram",
          content: (
            <div
              className="rounded-lg overflow-hidden border border-white/15"
              style={{ backgroundColor: "#0E0E0E" }}
            >
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fe38be570c9fa4db4bf5ac93e31effdc0%2F680b05998af640308e066a1a14ec064d?format=webp&width=800"
                alt="Wired Technology Project Topology"
                className="w-full h-auto object-contain"
              />
            </div>
          ),
        },
        {
          heading: "Access Methods",
          content:
            "The preferred method to connect to all the devices should be via their Console port, as documented in the Device List and found in mRemoteNG under the 'Wired Technology' folder.",
        },
        {
          heading: "Important Notes",
          content:
            "• All physical cables and DACs are connected as per visible in the topology and documented in details of connection for each switch.\n• All redundant/stacking links are either administratively down or blocked by STP until needed.\n• Please be careful and avoid creating loops on the network!",
        },
        {
          heading: "Network Devices",
          content: (
            <TableComponent
              headers={[
                "Device",
                "Model / OS",
                "SKU",
                "Console Access (Telnet) / MGMT",
              ]}
              rows={[
                [
                  "C03U26-8325-1",
                  "8325-48Y8C 48p 25G 8p 100G",
                  "JL635A",
                  "10.202.156.20:2318",
                ],
                [
                  "C03U27-8325-2",
                  "8325-48Y8C 48p 25G 8p 100G",
                  "JL635A",
                  "10.202.156.20:2319",
                ],
                [
                  "C03U29-5710",
                  "HPE 5710 24XGT 6QSFP+/2QSFP28 Switch",
                  "JL689A",
                  "10.202.156.20:2321",
                ],
                [
                  "C03U30-5710",
                  "HPE 5710 24XGT 6QSFP+/2QSFP28 Switch",
                  "JL689A",
                  "10.202.156.20:2322",
                ],
                [
                  "C03U24-2930M",
                  "ARUBA 2930M 24G POE+ 1-SLOT SWITCH",
                  "JL320A",
                  "10.202.156.20:2316",
                ],
                [
                  "C03U25-2930M",
                  "ARUBA 2930M 24G POE+ 1-SLOT SWITCH",
                  "JL320A",
                  "10.202.156.20:2317",
                ],
                [
                  "C03U23-6300M",
                  "Aruba 6300M 24-port 4-port SFP56 Switch",
                  "JL320A",
                  "10.202.156.20:2351",
                ],
                [
                  "C03U22-6300M",
                  "Aruba 6300M 24-port 4-port SFP56 Switch",
                  "JL320A",
                  "10.202.156.20:2352",
                ],
                [
                  "C03U31-6300F-1",
                  "Aruba 6300F 24G 4SFP56 Switch",
                  "JL668A",
                  "10.202.156.20:2305",
                ],
                [
                  "C03U32-6300F-2",
                  "Aruba 6300F 24G 4SFP56 Switch",
                  "JL668A",
                  "10.202.156.20:2306",
                ],
                [
                  "C03U28.7210",
                  "Aruba 7210 Mobility Controller",
                  "JW743A",
                  "10.202.156.20:2320",
                ],
                [
                  "vm-c01-arubabrg (management PC)",
                  "Windows Server 2019",
                  "na",
                  "172.17.2.67 / 10.93.144.55 (use RDP)",
                ],
                ["Wired-Client-01", "Windows 10", "na", "172.17.2.97"],
                ["Wired-Client-02", "Windows 10", "na", "172.17.2.94"],
              ]}
            />
          ),
        },
        {
          heading: "8325 Switches Interfaces",
          content: (
            <TableComponent
              headers={[
                "Switch",
                "Interface(s)",
                "Description",
                "Reference of transceiver in use",
              ]}
              rows={[
                [
                  "8325 Switches",
                  "1/1/1",
                  "10GbE links to the 5710 Switches",
                  "813874-B21 HPE 10GBase‑T SFP+ Transceiver",
                ],
                [
                  "8325 Switches",
                  "1/1/2",
                  "1GbE links to the 2930M Switches",
                  "J8177D HPE Aruba Networking 1G SFP RJ45 T 100m Cat5e Transceiver",
                ],
                [
                  "8325 Switches",
                  "1/1/3",
                  "1GbE links to the 2930M Switches",
                  "453156-001 HP BLc VC 1GB SFP RJ-45 Module",
                ],
                [
                  "8325 Switches",
                  "1/1/4",
                  "1GbE links to the 6300M Switches",
                  "J9281D Aruba 10G SFP+ to SFP+ 1m Direct Attach Copper Cable",
                ],
                [
                  "8325 Switches",
                  "1/1/5",
                  "10GbE-T to Mobility controller",
                  "2XJ9150D Aruba 10G SFP%2B LC SR 300m MMF XCVR Cable",
                ],
                [
                  "8325 Switches",
                  "1/1/2012",
                  "10GbE-T for VSX Keepalive",
                  "2XJ9150D Aruba 10G SFP%2B LC SR 300m MMF XCVR",
                ],
                [
                  "8325 Switches",
                  "1/1/45-46",
                  "2x 25G - Uplink to CORE router -6300F-1 & 6300F-2",
                  "2x JL488A Aruba 25G SFP28 to SFP28 3m Direct Attach Copper Cable",
                ],
                [
                  "8325 Switches",
                  "1/1/55-56",
                  "100GbE-QSFP-DAC for VSX ISL",
                  "2x R0Z25A 100G QSFP28 to QSFP28 1m DAC Cable",
                ],
                [
                  "8325 Switches",
                  "MGMT",
                  "Management Port connected to TOR1-VSF switch",
                  "RJ45",
                ],
              ]}
            />
          ),
        },
        {
          heading: "5710 Switches Interfaces",
          content: (
            <TableComponent
              headers={[
                "Switch",
                "Interface(s)",
                "Description",
                "Transceiver /RJ45",
              ]}
              rows={[
                [
                  "5710 Switches",
                  "FGx/0/25-26",
                  "40GbE SFP28-DAC for IRF Link",
                  "2x JG326A HPE X240 40G QSFP+ QSFP+ 1m DAC Cable",
                ],
                [
                  "5710 Switches",
                  "Ten1/0/1-TG2/0/1 (lag1)",
                  "Uplink to 8325 Switches",
                  "2xRj45 to 813874-B21 HPE 10GBase-T SFP+ to RJ45 transceiver",
                ],
                [
                  "5710 Switches",
                  "MGMT",
                  "Management Port connected to TOR1-VSF switch",
                  "RJ45",
                ],
              ]}
            />
          ),
        },
        {
          heading: "2930M Switches Configuration",
          content: (
            <TableComponent
              headers={[
                "Switch",
                "Interface(s)",
                "Description",
                "Transceiver /RJ45",
              ]}
              rows={[
                [
                  "2930M Switches x2",
                  "22-23",
                  "2x1GbE for trunk trk1 ISL",
                  "2xRj45 Interswitch 2930F link",
                ],
                [
                  "2930M Switches x2",
                  "1-2",
                  "2x1Gbe Uplink to 8325 Switches VSX",
                  "4xRj45 to J8177D Aruba 1G SFP RJ45 T 100m Cat5e Transceiver",
                ],
                [
                  "2930M Switches x2",
                  "24",
                  "Management Port connected to TOR1-VSF switch",
                  "RJ45",
                ],
              ]}
            />
          ),
        },
        {
          heading: "6300M Switches Configuration",
          content: (
            <TableComponent
              headers={[
                "Switch",
                "Interface(s)",
                "Description",
                "Transceiver /RJ45",
              ]}
              rows={[
                [
                  "6300M Switches x2",
                  "27-28",
                  "2x50GbE-DAC for VSF",
                  "2x R0M46A HPE 50G SFP56 to SFP56 0.65m DAC Cable",
                ],
                [
                  "6300M Switches x2",
                  "x/1/26",
                  "2x10Gbe transceivers for uplink to VSX 60",
                  "2x J9281D Aruba 10G SFP28 to SFP28 1m DAC Cable",
                ],
                [
                  "6300M Switches x2",
                  "24",
                  "Management Port connected to TOR1-VSF switch",
                  "RJ45",
                ],
              ]}
            />
          ),
        },
        {
          heading: "6300F Switches Configuration",
          content: (
            <TableComponent
              headers={[
                "Switch",
                "Interface(s)",
                "Description",
                "Transceiver /RJ45",
              ]}
              rows={[
                [
                  "6300F switches X2",
                  "1/1/27-28",
                  "2x 50G - ISL between two core routers",
                  "2x R0M46A Aruba 50G SFP56 to SFP56 0.65m DAC Cable",
                ],
                [
                  "6300F switches X2",
                  "1/1/2025",
                  "25G – downlink to C03U26-8325-1",
                  "2x JL488A 25G SFP28 3M DAC",
                ],
                [
                  "6300F switches X2",
                  "1/1/2026",
                  "25G – downlink to C03U27-8325-2",
                  "1xJL487A 25G SFP28 0.65M DAC, 1x JL488A 25G SFP28 3M DAC",
                ],
                [
                  "6300F switches x2",
                  "MGMT",
                  "Management Port connected to TOR1-VSF switch",
                  "RJ45",
                ],
              ]}
            />
          ),
        },
        {
          heading: "VLAN Configuration",
          content:
            "VLAN Trunk | VLAN 1: Default None | VLAN 2: MGMT 172.17.2.0/24 | VLAN 3: DATA 172.17.3.0/24",
        },
      ],
    },
    "advanced-wired": {
      title: "Advanced Wired Technology Project",
      sections: [
        {
          heading: "Overview",
          content:
            "The Advanced Wired Project contains an interconnected and redundant topology consisting of 8360, 6200F, 5140, 2930F and 5940 switches, interconnected in a way that closely matches the topology of the official ACSP/ACSX Certification Trainings. This Project is ideal for certification learning and complex issue reproduction. This project is complementary with the Wired Technology Project, in way that we have a full sort of interoperability connection between VSX and other OS that may include VSX-VSF CX, VSX-VSF PVOS, VSX-IRF, VSX Comware standalone, VSX-standalone CX, VSX-Standalone PVOS.",
        },
        {
          heading: "Topology Diagram",
          content: (
            <div
              className="rounded-lg overflow-hidden border border-white/15"
              style={{ backgroundColor: "#0E0E0E" }}
            >
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fe38be570c9fa4db4bf5ac93e31effdc0%2F680b05998af640308e066a1a14ec064d?format=webp&width=800"
                alt="Advanced Wired Project Topology"
                className="w-full h-auto object-contain"
              />
            </div>
          ),
        },
        {
          heading: "Access Methods",
          content:
            "The preferred method to connect to all the devices should be via their Console port, as documented in the Device List and found in mRemoteNG under the 'Advanced Wired Project' folder.",
        },
        {
          heading: "Important Notes",
          content:
            "• All physical cables and DACs are connected as per visible in the below topology and documented in details of connection for each switch.\n• All redundant/stacking links are either administratively down or blocked by STP until needed.\n• Please be careful and avoid creating loops on the network!",
        },
        {
          heading: "Network Devices",
          content: (
            <TableComponent
              headers={[
                "Device",
                "Model / OS",
                "Console Access (Telnet) / MGMT",
              ]}
              rows={[
                [
                  "AR03U23-8525",
                  "8325-48Y8C 48p 25G 8p 100G (JL635A)",
                  "172.16.16.14:2310",
                ],
                [
                  "AR03U22-8525",
                  "8325-48Y8C 48p 25G 8p 100G (JL635A)",
                  "172.16.16.14:2309",
                ],
                [
                  "AR03U19-6300M",
                  "6300M 24-port 1GbE (JL662A)",
                  "172.16.16.14:2306",
                ],
                [
                  "AR03U18-6300M",
                  "6300M 24-port 1GbE (JL662A)",
                  "172.16.16.14:2307",
                ],
                [
                  "AR03U21-5940",
                  "5940 48SFP+ 6QSFP+ (JH395A)",
                  "172.16.16.14:2321",
                ],
                [
                  "AR03U20-5940",
                  "5940 48SFP+ 6QSFP+ (JH395A)",
                  "172.16.16.14:2324",
                ],
                [
                  "AR03U17-2530-OOBM",
                  "2530-24G (J9776A)",
                  "172.17.15.6 (use SSH)",
                ],
                [
                  "RouterA",
                  "AOS-CX Virtual 10.14.1000",
                  "172.17.16.41 (use SSH)",
                ],
                [
                  "RouterB",
                  "AOS-CX Virtual 10.14.1000",
                  "172.17.16.42 (use SSH)",
                ],
                [
                  "RouterC",
                  "AOS-CX Virtual 10.14.1000",
                  "172.17.16.43 (use SSH)",
                ],
                [
                  "MC1",
                  "Virtual Mobility Controller",
                  "Not connected (on request)",
                ],
                [
                  "Wired-MGMT-01",
                  "Windows Server 2016",
                  "172.17.16.25 (use RDP)",
                ],
                ["Wired-Client-01", "Windows 10", "172.17.16.26 (use RDP)"],
                ["Wired-Client-02", "Windows 10", "172.17.16.27 (use RDP)"],
              ]}
            />
          ),
        },
        {
          heading: "8325 Switches Interfaces",
          content: (
            <TableComponent
              headers={["Switch", "Interface(s)", "Description"]}
              rows={[
                [
                  "8325 Switches",
                  "1/1/1-1/1/2",
                  "10GbE links to the 6300M Switches",
                ],
                [
                  "8325 Switches",
                  "1/1/3-1/1/4",
                  "10GbE links to the 5940 Switches",
                ],
                [
                  "8325 Switches",
                  "1/1/5",
                  "Link to virtual Mobility Controller",
                ],
                ["8325 Switches", "1/1/7", "Link to virtual AOS-CX Routers"],
                ["AR03U23-8525", "1/1/36", "Uplink to the Lab Core"],
                ["8325 Switches", "1/1/45", "1GbE link for VSX Keepalive"],
                ["8325 Switches", "1/1/46-48", "10GbE-SFP+-DAC for VSX ISL"],
                [
                  "8325 Switches",
                  "MGMT",
                  "Management Port connected to OOBM Switch",
                ],
              ]}
            />
          ),
        },
        {
          heading: "6300M Switches Interfaces",
          content: (
            <TableComponent
              headers={["Switch", "Interface(s)", "Description"]}
              rows={[
                ["AR03U19-6300M", "1/1/1", "Link to MGMT PC 1"],
                ["AR03U19-6300M", "1/1/3", "Link to Client PC 1"],
                ["6300M Switches", "1/1/25-26", "Uplink to 8325 Switches"],
                ["6300M Switches", "1/1/27-28", "10GbE links for VSF ISL"],
              ]}
            />
          ),
        },
        {
          heading: "5940 Switches Interfaces",
          content: (
            <TableComponent
              headers={["Switch", "Interface(s)", "Description"]}
              rows={[
                ["5940 Switches", "Ten1/1/19-20", "10GbE links for IRF ISL"],
                ["5940 Switches", "Ten1/1/23-24", "Uplink to 8325 Switches"],
              ]}
            />
          ),
        },
        {
          heading: "VLAN Configuration",
          content:
            "VLAN Trunk | VLAN 1: Default None | VLAN 2: MGMT 172.17.2.0/24 | VLAN 3: DATA 172.17.3.0/24 | VLAN 251: MGMT Net 10.251.1.0/24",
        },
      ],
    },
    clearpass: {
      title: "ClearPass Project",
      sections: [
        {
          heading: "Overview",
          content:
            "This project is inspired from the Aruba ClearPass fundamental and essential training and is intended primarily for use by the ClearPass team.",
        },
        {
          heading: "Topology Diagram",
          content: (
            <div
              className="rounded-lg overflow-hidden border border-white/15"
              style={{ backgroundColor: "#0E0E0E" }}
            >
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fe38be570c9fa4db4bf5ac93e31effdc0%2F1fb260ccf31949a1894e00ff95006c99?format=webp&width=800"
                alt="ClearPass Project Topology"
                className="w-full h-auto object-contain"
              />
            </div>
          ),
        },
        {
          heading: "Network Connectivity",
          content:
            "VLAN 2 (172.17.2.x/24, GW 172.17.2.254) is used for connectivity from the VM/Software to the lab network. Static IP addresses are reserved on the Assignments sheet. You can find a list of software and IPs details on the Device List (wired for switches and VM tab for the list of software and it's details).",
        },
        {
          heading: "Infrastructure Components",
          content:
            "TOR1-VSF: 6200F Switch with POE+ | 2930F Switches: Provide POE for APs | Mobility Controllers: 7210 and 7024 | ClearPass Servers: 4x version 6.9.0, 4x version 6.11.1 | Virtual Servers: WiFi host client, AD/DNS/DHCP server | Network Access Point: Instant Access point (iAP) connectivity",
        },
        {
          heading: "VLAN Configuration",
          content:
            "Gateway: always .254 | VLAN 1590: TUN MGMT/OOBM (10.202.156.0/22) | VLAN 2: MGMT (172.17.2.0/24) | VLAN 10: CLEARPASS (171.17.10.0/24)",
        },
        {
          heading: "Virtual Servers",
          content: (
            <TableComponent
              headers={[
                "System",
                "Hostname",
                "NIC1 / Management IP",
                "NIC2 / Data IP",
              ]}
              rows={[
                [
                  "ClearPass 6.11",
                  "C06-CPPM-3",
                  "172.17.2.131",
                  "172.17.10.131",
                ],
                [
                  "ClearPass 6.9",
                  "C06-CPPM-4",
                  "172.17.2.133",
                  "172.17.10.133",
                ],
                [
                  "ClearPass 6.11 Monitoring",
                  "C06-CPPM-Monitoring",
                  "172.17.2.132",
                  "172.17.10.132",
                ],
                [
                  "Windows Server 2016",
                  "c06-CPPM-AD",
                  "172.17.2.135",
                  "172.17.10.135",
                ],
                [
                  "Windows 10 Management",
                  "C06-CPPM-Wired-1",
                  "172.17.2.136",
                  "172.17.10.136",
                ],
                [
                  "Windows 11",
                  "C06-CPPM-Wired-2",
                  "172.17.2.137",
                  "172.17.10.137",
                ],
                [
                  "Windows 10 WiFi Host",
                  "c06-CPPM-Wifi-host",
                  "172.17.2.138",
                  "172.17.10.138",
                ],
                [
                  "Ubuntu Client",
                  "c06-CPPM-Ubuntu-host",
                  "172.17.2.139",
                  "172.17.10.139",
                ],
              ]}
            />
          ),
        },
      ],
    },
    "wireless-aos": {
      title: "Wireless AOS Project",
      sections: [
        {
          heading: "Overview",
          content:
            "The Wireless AOS Project (former Wireless L1/L2 and Training Projects combined) contains a wireless topology with numerous MMs, Controllers, APs, Wireless Clients, and related software interconnected by PoE+ capable core switches. The Project is intended primarily to meet the needs of the engineers working with wireless technology and should be suitable to reproduce both simple and complex customer issues, as well as provide training when needed.",
        },
        {
          heading: "Topology Diagram",
          content: (
            <div
              className="rounded-lg overflow-hidden border border-white/15"
              style={{ backgroundColor: "#0E0E0E" }}
            >
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fe38be570c9fa4db4bf5ac93e31effdc0%2F5eedcc45293c47fca5efde586cdd875b?format=webp&width=800"
                alt="Wireless AOS Project Topology"
                className="w-full h-auto object-contain"
              />
            </div>
          ),
        },
        {
          heading: "Core Architecture",
          content:
            "Features a 5406Rzl2 switch at the core (W-SW-1-AOS), where the Mobility Conductors and many Controllers are directly connected. The 5406Rzl2 chassis contains multiples modules, which provides PoE+ power to the Wireless APs connected there and connected to the virtual environment where we do have dedicated ClearPass/airwave and NPS and DHCP server.",
        },
        {
          heading: "Virtual Environment",
          content:
            "Wireless Clients: Available via Virtual Environment with USB WLAN NICs. Virtual Servers: Server 2016, NPS/DHCP, AO Server1.aos, ClearPass 11, Airwave, Virtual Mobility Controllers, Virtual WLAN Clients (Windows 10 and Linux).",
        },
        {
          heading: "VLAN Configuration Details",
          content: (
            <TableComponent
              headers={["ID", "VLAN Name", "Subnet", "Gateway", "Description"]}
              rows={[
                [
                  "100",
                  "VLAN 100",
                  "10.10.100.0/24",
                  "10.10.100.1 on W-SW1-AOS",
                  "MMs",
                ],
                [
                  "101",
                  "VLAN 101",
                  "10.10.101.0/24",
                  "10.10.101.1 on W-SW1-AOS",
                  "Controllers 1",
                ],
                [
                  "102",
                  "VLAN 102",
                  "10.10.102.0/24",
                  "10.10.102.1 on W-SW1-AOS",
                  "Controllers 2",
                ],
                [
                  "103",
                  "VLAN 103",
                  "10.10.103.0/24",
                  "10.10.103.1 on W-SW1-AOS",
                  "Controllers 3",
                ],
                [
                  "104",
                  "VLAN 104",
                  "10.10.104.0/24",
                  "10.10.104.1 on W-SW1-AOS",
                  "Controllers 4",
                ],
                [
                  "105",
                  "VLAN 105",
                  "10.10.105.0/24",
                  "10.10.105.1 on W-SW1-AOS",
                  "Controllers 5",
                ],
                [
                  "106",
                  "VLAN 106",
                  "10.10.106.0/24",
                  "10.10.106.1 on W-SW1-AOS",
                  "APs",
                ],
                [
                  "107",
                  "VLAN 107",
                  "10.10.107.0/24",
                  "10.10.107.1 on W-SW1-AOS",
                  "APs",
                ],
                [
                  "108",
                  "VLAN 108",
                  "10.10.108.0/24",
                  "10.10.108.1 on W-SW1-AOS",
                  "APs",
                ],
                [
                  "109",
                  "VLAN 109",
                  "10.10.109.0/24",
                  "10.10.109.1 on W-SW1-AOS",
                  "APs",
                ],
                [
                  "110",
                  "VLAN 110",
                  "10.10.110.0/24",
                  "10.10.110.1 on W-SW1-AOS",
                  "APs RAP",
                ],
                [
                  "111-118",
                  "VLAN 111-VLAN118",
                  "10.10.111-118.0/24",
                  "10.10.11x.1 on W-SW1-AOS",
                  "Clients network or other",
                ],
                [
                  "119",
                  "VLAN 119",
                  "10.10.119.0/24",
                  "10.10.119.1 on W-SW1-AOS",
                  "Hardware MM",
                ],
                [
                  "120",
                  "VLAN 120",
                  "10.10.120.0/24",
                  "10.10.120.1 on W-SW1-AOS",
                  "Servers",
                ],
              ]}
            />
          ),
        },
        {
          heading: "Important VLAN Notes",
          content:
            "No DHCP in 100-105, 119 and 120 | Local DHCP server preconfigured in switch for VLAN 106 | Use DHCP server (10.10.100.10) for rest VLANs 107-118 | All VLANs should be defined in switches | 10.10.x.1-4 range is reserved. 10.10.x.1 for Gateway (W-SW1-AOS)",
        },
        {
          heading: "Wireless Clients",
          content: (
            <TableComponent
              headers={["System", "Hostname", "IP Address"]}
              rows={[
                [
                  "WLAN-Client-1",
                  "Windows10-aosuser1.aos",
                  "172.17.2.66 / 10.202.156.64",
                ],
                [
                  "WLAN-Client-2",
                  "Ubunto_wifiuser",
                  "172.17.2.88 / 10.202.156.60",
                ],
              ]}
            />
          ),
        },
        {
          heading: "Wireless Virtual Servers",
          content: (
            <TableComponent
              headers={["System", "Hostname", "MGMT IP Address", "Data ip"]}
              rows={[
                [
                  "NPS/DHCP For Clients",
                  "aosserver1.aos",
                  "172.17.2.120 / 10.202.156.61",
                  "10.10.100.10",
                ],
                [
                  "ClearPass10",
                  "aosclearpass.aos",
                  "172.17.2.112 / 10.202.156.60",
                  "10.10.40.112",
                ],
                [
                  "Airwave",
                  "aosairwave.aos",
                  "172.17.2.113 / 10.202.156.60",
                  "10.10.100.114",
                ],
              ]}
            />
          ),
        },
      ],
    },
    "wireless-iap": {
      title: "Wireless IAP Project",
      sections: [
        {
          heading: "Overview",
          content:
            "The Wireless IAP Project (former Wireless L1/L2 and Training Projects combined) contains a wireless topology with numerous MMs, APs, Wireless Clients, and related software interconnected by PoE+ capable switches. There is also IAP Clusters, and a few APs managed in Aruba Central. The Project is intended primarily to meet the needs of the engineers working with wireless technology and should be suitable to reproduce both simple and complex customer issues, as well as provide training when needed.",
        },
        {
          heading: "Topology Diagram",
          content: (
            <div
              className="rounded-lg overflow-hidden border border-white/15"
              style={{ backgroundColor: "#0E0E0E" }}
            >
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fe38be570c9fa4db4bf5ac93e31effdc0%2F9f5880a1db424dcdbb8f86439455ecbd?format=webp&width=800"
                alt="Wireless IAP Project Topology"
                className="w-full h-auto object-contain"
              />
            </div>
          ),
        },
        {
          heading: "Core Infrastructure",
          content:
            "Features a single 5406 Switch at the core (W-sw-2-IAP), where multiple IAPs are connected through module C. The W-SW2-IAP is also connected to the virtual environment where we do have dedicated ClearPass/airwave and NPS and DHCP server. Virtual Mobility controller can also be accessed.",
        },
        {
          heading: "Virtual Environment",
          content:
            "Servers: Server 2016 Management PC, NPS/DHCP, AO Server1.aos, ClearPass 11, Airwave, Virtual Mobility Controllers/Conductors, Virtual WLAN Clients (Windows19, Linux), Admin consoles.",
        },
        {
          heading: "VLAN Configuration Details",
          content: (
            <TableComponent
              headers={[
                "ID",
                "VLAN Name",
                "Subnet",
                "Gateway",
                "Description",
                "Up Switch / Ports",
                "Hostname (VC)",
              ]}
              rows={[
                [
                  "30",
                  "VLAN 30",
                  "10.10.30.0/24",
                  "10.10.30.1 on W-SW-2-IAP",
                  "Cluster 1 (version 8.10.x) APs: 3xx,5xx,6xx",
                  "W-SW2-IAP / C2-C5",
                  "IAP1.iap",
                ],
                [
                  "31",
                  "VLAN 31",
                  "10.10.31.0/24",
                  "10.10.31.1 on W-SW-2-IAP",
                  "Cluster 2 (version 8.11.x) APs: 3xx",
                  "W-SW2-IAP / C6-C9",
                  "IAP2.iap",
                ],
                [
                  "32",
                  "VLAN 32",
                  "10.10.32.0/24",
                  "10.10.32.1 on W-SW-2-IAP",
                  "Cluster 3 (version 8.6.x) APs: 2xx,3xx",
                  "W-SW2-IAP / C10-C13",
                  "IAP3.iap",
                ],
                [
                  "33",
                  "VLAN 33",
                  "10.10.33.0/24",
                  "10.10.33.1 on W-SW-2-IAP",
                  "IAP VPN controller",
                  "",
                  "",
                ],
                [
                  "34",
                  "VLAN 34",
                  "10.10.34.0/24",
                  "10.10.34.1 on W-SW-2-IAP",
                  "other or needed for future",
                  "",
                  "",
                ],
                [
                  "35",
                  "VLAN 35",
                  "10.10.35.0/24",
                  "10.10.35.1 on W-SW-2-IAP",
                  "other or needed for future",
                  "",
                  "",
                ],
                [
                  "36",
                  "VLAN 36",
                  "10.10.36.0/24",
                  "10.10.36.1 on W-SW-2-IAP",
                  "Client's network or other",
                  "",
                  "",
                ],
                [
                  "37",
                  "VLAN 37",
                  "10.10.37.0/24",
                  "10.10.37.1 on W-SW-2-IAP",
                  "Client's network or other",
                  "",
                  "",
                ],
                [
                  "38",
                  "VLAN 38",
                  "10.10.38.0/24",
                  "10.10.38.1 on W-SW-2-IAP",
                  "Client's network or other",
                  "",
                  "",
                ],
                [
                  "39",
                  "VLAN 39",
                  "10.10.39.0/24",
                  "10.10.39.1 on W-SW-2-IAP",
                  "Client's network or other",
                  "",
                  "",
                ],
                [
                  "40",
                  "VLAN 40",
                  "10.10.40.0/24",
                  "10.10.40.1 on W-SW-2-IAP",
                  "ClearPass/Test Users....",
                  "",
                  "",
                ],
              ]}
            />
          ),
        },
        {
          heading: "Important VLAN Notes",
          content:
            "Network address 10.10.x.1-10 range is reserved. 10.10.x.1 for Gateway (W-SW2-IAP), 10.10.x.9 for VC IP | For VLANs 30-35: DHCP configured and served in Switch | For VLANs 36-39: External DHCP server (10.10.40.10) dedicated for IAP Team | No DHCP server in VLAN 40",
        },
        {
          heading: "Wireless Clients",
          content: (
            <TableComponent
              headers={["System", "Hostname", "IP Address"]}
              rows={[
                [
                  "WLAN-Client-1",
                  "Windows10-1.iapuser1.iap",
                  "172.17.2.32 / 10.202.156.64",
                ],
                [
                  "WLAN-Client-2",
                  "Ubunto.ipauser2.iap",
                  "172.17.2.88 / 10.202.156.60",
                ],
              ]}
            />
          ),
        },
        {
          heading: "Wireless Servers",
          content: (
            <TableComponent
              headers={["System", "Hostname", "MGMT IP Address", "Data ip"]}
              rows={[
                [
                  "NPS/DHCP For Clients",
                  "iapserver1.iap",
                  "172.17.2.119 / 10.202.156.68",
                  "10.10.40.10",
                ],
                [
                  "ClearPass10",
                  "iapclearpass.iap",
                  "172.17.2.111 / 10.202.156.60",
                  "10.10.40.113",
                ],
                [
                  "Airwave",
                  "iapairwave.iap",
                  "172.17.2.114 / 10.202.156.60",
                  "10.10.40.114",
                ],
              ]}
            />
          ),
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
    "topology",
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
                          onClick={() =>
                            window.open(project.guacamole, "_blank")
                          }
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
                      Toggle between views • Open in new tab for full control •
                      Expand to fullscreen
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
                    project. You can ask for documentation, guides, tutorials,
                    or any other information you need.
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
                  {showDocumentation
                    ? "Hide project details"
                    : "View detailed project documentation and architecture"}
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
              {getProjectDocumentation(projectId)?.sections.map(
                (section, idx) => (
                  <div key={idx}>
                    <h3 className="text-xl font-semibold text-green-300 mb-3">
                      {section.heading}
                    </h3>
                    {typeof section.content === "string" ? (
                      <p className="text-slate-300 leading-relaxed">
                        {section.content}
                      </p>
                    ) : (
                      <div className="text-slate-300">{section.content}</div>
                    )}
                  </div>
                ),
              )}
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
