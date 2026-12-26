/**
 * Intronic Labs — Portfolio / Projects Data
 * ---------------------------------------------------------------------------
 * HOW TO ADD A NEW PROJECT:
 *   1. Place project images in assets/images/ (16:9 ratio recommended, e.g. 1280×720).
 *   2. Copy one of the project objects below and give it a unique `id` (URL slug).
 *   3. Save the file — the homepage gallery, filters, and project.html detail
 *      page update automatically with zero build step required.
 *
 * NOTE: `category` values drive the homepage filter buttons:
 *   "PCB Design" | "Embedded & IoT" | "Power Electronics" | "Product Dev"
 */

window.INTRONIC_PROJECTS = [
  {
    id: "industrial-iot-edge-gateway",
    title: "Industrial IoT Edge Gateway",
    subtitle: "Multi-protocol DIN-rail telemetry gateway with LTE-M, Ethernet, and isolated RS-485",
    category: "Embedded & IoT",
    tags: ["6-Layer PCB", "STM32H7", "LTE-M / PoE", "Modbus RTU"],
    year: "2026",
    status: "Production Ready",
    clientType: "Industrial Automation",
    image: "assets/images/project-industrial-gateway.jpg",
    gallery: [
      {
        src: "assets/images/project-industrial-gateway.jpg",
        caption: "Machined anodized aluminum enclosure paired with the 6-layer mainboard assembly"
      },
      {
        src: "assets/images/project-motor-controller.jpg",
        caption: "High-density matte-black PCB routing and ENIG pad finish"
      },
      {
        src: "assets/images/about-lab.jpg",
        caption: "Bring-up, protocol verification, and signal integrity testing on the bench"
      }
    ],
    summary:
      "A ruggedized edge gateway engineered to bridge legacy factory PLCs and modern cloud analytics. Features isolated industrial interfaces, dual-supply redundancy with PoE, and secure OTA firmware updates.",
    highlights: [
      "6-layer controlled-impedance PCB separating high-speed Ethernet/DDR zones from isolated RS-485 field buses",
      "Wide 9–36 V DC industrial input with TVS surge protection, reverse-polarity protection, and IEEE 802.3af PoE",
      "Custom FreeRTOS firmware supporting MQTT over TLS, Modbus RTU/TCP polling, and local flash buffering",
      "Thermal-path aluminum enclosure design supporting passive operation from -40 °C to +70 °C"
    ],
    challenge:
      "Industrial facilities required reliable telemetry collection in high-EMI environments with legacy serial machinery, intermittent cellular backhaul, and strict thermal constraints inside sealed control cabinets.",
    solution:
      "We architected a split-plane 6-layer PCB with 2.5 kVrms galvanic isolation on every field bus, shielded cellular/GNSS RF traces, and a store-and-forward flash ring buffer inside the embedded firmware to guarantee zero packet loss during outages.",
    specs: [
      { label: "MCU Architecture", value: "ARM Cortex-M7 (STM32H7 series)" },
      { label: "PCB Stackup", value: "6-Layer FR4, ENIG finish, 1 oz / 2 oz" },
      { label: "Connectivity", value: "10/100 Ethernet (PoE), LTE-M/NB-IoT, BLE" },
      { label: "Field Interfaces", value: "2× Isolated RS-485, CAN 2.0B, 4× DI/DO" },
      { label: "Power Input", value: "9–36 V DC redundant / PoE" },
      { label: "Operating Temp", value: "-40 °C to +70 °C (passive)" },
      { label: "Firmware Stack", value: "FreeRTOS, lwIP, mbedTLS, MQTT" },
      { label: "Enclosure", value: "CNC anodized aluminum, DIN-rail mount" }
    ],
    deliverables: [
      "System Architecture & Block Diagram",
      "Full Schematics & BOM Optimization",
      "6-Layer PCB Layout & Gerber / ODB++",
      "Assembly Drawings & Pick-and-Place",
      "FreeRTOS Firmware & OTA Bootloader",
      "Mechanical Enclosure STEP Files",
      "Functional Test Jig Specification"
    ]
  },
  {
    id: "compact-foc-motor-controller",
    title: "Compact FOC Brushless Motor Controller",
    subtitle: "High-density 48 V / 60 A vector-control drive for robotics and autonomous actuators",
    category: "Power Electronics",
    tags: ["4-Layer 2oz", "FOC Control", "CAN-FD", "High Current"],
    year: "2026",
    status: "Prototype Validated",
    clientType: "Robotics & Motion",
    image: "assets/images/project-motor-controller.jpg",
    gallery: [
      {
        src: "assets/images/project-motor-controller.jpg",
        caption: "High-current MOSFET stage with heavy-copper busbar paths and low-inductance layout"
      },
      {
        src: "assets/images/about-lab.jpg",
        caption: "Current-loop tuning and gate-drive switching waveform capture"
      }
    ],
    summary:
      "A palm-sized Field-Oriented Control (FOC) brushless motor drive designed for quiet, high-torque robotic joints. Combines heavy-copper power routing with real-time inline current sensing and deterministic CAN-FD control.",
    highlights: [
      "Compact 68 × 46 mm 4-layer heavy-copper PCB achieving up to 60 A peak phase current with optimized gate loops",
      "Inline low-drift shunt sensing enabling smooth closed-loop torque, velocity, and position control at 25 kHz PWM",
      "Integrated magnetic encoder header, NTC thermal protection, and programmable hardware over-current trip",
      "CAN-FD daisy-chain interface for synchronized multi-axis robotic actuator networks"
    ],
    challenge:
      "Standard off-the-shelf ESC modules lacked precision low-speed torque control, generated excessive switching ringing, and exceeded the mechanical envelope of compact actuator housings.",
    solution:
      "Using tight Kelvin gate-return routing, snubber characterization, and symmetrical 3-phase copper pours, we cut parasitic loop inductance dramatically and validated clean switching margins across the full 18–56 V operating bus.",
    specs: [
      { label: "Bus Voltage", value: "18–56 V DC (6S–12S Li-Ion)" },
      { label: "Phase Current", value: "35 A continuous / 60 A peak" },
      { label: "Control Algorithm", value: "Sensor/Sensorless FOC @ 25 kHz" },
      { label: "MCU", value: "STM32G4 (math accelerator + HRTIM)" },
      { label: "PCB Construction", value: "4-Layer FR4, 2 oz outer/inner copper" },
      { label: "Board Dimensions", value: "68 × 46 × 14 mm" },
      { label: "Comms Interface", value: "CAN-FD, UART, SPI Encoder" },
      { label: "Protections", value: "OCP, OVP, UVLO, OTP, Shoot-through" }
    ],
    deliverables: [
      "Power Stage Loss & Thermal Calculations",
      "Schematics & Altium/KiCad Project Files",
      "4-Layer Heavy-Copper PCB Layout",
      "FOC Firmware Core & Tuning Utility",
      "Switching & Thermal Validation Report"
    ]
  },
  {
    id: "lorawan-environmental-node",
    title: "LoRaWAN Environmental Sensor Node",
    subtitle: "Ultra-low-power multi-year wireless telemetry node for smart agriculture and logistics",
    category: "Product Dev",
    tags: ["LoRaWAN", "Ultra-Low Power", "RF Layout", "Enclosure"],
    year: "2025",
    status: "Small-Batch Production",
    clientType: "Smart Agriculture & Climate",
    image: "assets/images/project-rf-sensor.jpg",
    gallery: [
      {
        src: "assets/images/project-rf-sensor.jpg",
        caption: "Compact weather-sealed sensor enclosure paired with the custom circular RF PCB"
      },
      {
        src: "assets/images/product-il-sense-blueprint.svg",
        caption: "Industrial telemetry enclosure concept for outdoor deployment"
      }
    ],
    summary:
      "An end-to-end electronic product designed from initial brief through enclosure CAD and pilot batch bring-up. Monitors temperature, humidity, barometric pressure, and soil/ambient probes over multi-kilometer LoRaWAN links.",
    highlights: [
      "Sub-2.2 µA deep-sleep current achieving multi-year battery autonomy on a single Li-SOCl2 cell",
      "Tuned 868/915 MHz RF matching network with co-planar waveguide feedline and ceramic chip antenna",
      "IP67-ready compact enclosure with ultrasonic-friendly seam geometry and recessed status light-pipe",
      "NFC tap-to-provision firmware workflow for zero-touch field deployment"
    ],
    challenge:
      "Field deployments required multi-kilometer wireless range from inside a compact sealed housing without sacrificing multi-year battery life or blowing the unit BOM target.",
    solution:
      "We paired a power-gated sensor bus with an integrated STM32WL sub-GHz SoC, performed VNA-assisted antenna matching inside the real enclosure stack, and engineered a cost-optimized 4-layer BOM suited for volume SMT manufacturing.",
    specs: [
      { label: "Wireless Radio", value: "LoRaWAN Class A (868 / 915 MHz) + NFC" },
      { label: "Deep Sleep Current", value: "2.1 µA @ 3.6 V" },
      { label: "Expected Battery Life", value: "3–5 years (15 min uplink interval)" },
      { label: "Onboard Sensors", value: "Temp, RH, Pressure, Ambient Light" },
      { label: "External Probe", value: "IP67 connector (I²C / Analog / SDI-12)" },
      { label: "Antenna", value: "Tuned ceramic chip + u.FL option" },
      { label: "Target Rating", value: "IP67 outdoor enclosure" },
      { label: "BOM Optimization", value: "Single-sided SMT for low assembly cost" }
    ],
    deliverables: [
      "Concept & Power Budget Spreadsheet",
      "RF-Matched Schematics & 4-Layer PCB",
      "LoRaWAN Firmware & Decoder Payloads",
      "3D Printable & Tooling-Ready CAD",
      "Panelization & Production Test Plan"
    ]
  },
  {
    id: "smart-bms-16s-platform",
    title: "Smart 16S Lithium BMS Platform",
    subtitle: "High-voltage battery management board with active monitoring, isolation, and CAN telemetry",
    category: "Power Electronics",
    tags: ["BMS", "Isolated CAN", "High Voltage", "Safety Design"],
    year: "2025",
    status: "Field Testing",
    clientType: "Energy Storage & EV",
    image: "assets/images/project-bms-blueprint.svg",
    gallery: [
      {
        src: "assets/images/project-bms-blueprint.svg",
        caption: "4-layer BMS isolation architecture featuring milled slots and balanced resistor banks"
      },
      {
        src: "assets/images/about-lab.jpg",
        caption: "Protection threshold validation and quiescent sleep profiling"
      }
    ],
    summary:
      "A modular battery management system engineered for 16-series LiFePO4 and NMC battery packs in stationary energy storage and light electric mobility. Delivers precision cell monitoring, SoC/SoH estimation, and isolated diagnostics.",
    highlights: [
      "16-channel precision cell voltage sensing (±1.5 mV accuracy) with 6-point distributed NTC pack thermistors",
      "Creepage/clearance milled isolation slots separating the high-voltage pack domain from MCU and CAN interfaces",
      "Hardware secondary over-voltage/over-current protection independent of firmware execution",
      "Ultra-low quiescent sleep draw (< 150 µA) preserving pack charge during extended storage"
    ],
    challenge:
      "Pack integrators needed a reliable, serviceable BMS that maintained high cell-balance accuracy while surviving heavy inductive load dumps and long-term thermal cycling.",
    solution:
      "We combined a dedicated automotive-grade AFE with dual-stage analog/digital protection thresholds, reinforced isolation barriers, and conformal-coating-friendly component clearances for harsh deployment environments.",
    specs: [
      { label: "Pack Configuration", value: "8S–16S LiFePO4 / NMC" },
      { label: "Pack Voltage Range", value: "24 V to 67.2 V DC" },
      { label: "Balancing Method", value: "Passive, thermal-throttled up to 200 mA" },
      { label: "Current Sensing", value: "Isolated high-side shunt, ±200 A" },
      { label: "Isolation", value: "2.5 kVrms CAN & RS-485 barrier" },
      { label: "Sleep Current", value: "< 150 µA" },
      { label: "PCB Finish", value: "4-Layer FR4, 2 oz Cu, ENIG" },
      { label: "Diagnostics", value: "CAN 2.0B, UART bootloader, LED array" }
    ],
    deliverables: [
      "Safety & Protection Architecture Spec",
      "Complete Schematics & Creepage Review",
      "Production PCB Package & DFM Notes",
      "Embedded SoC Estimation Firmware",
      "Pack Integration & Harness Guide"
    ]
  },
  {
    id: "legacy-controller-redesign",
    title: "Legacy Control Board Reverse Engineering",
    subtitle: "Full schematic capture, obsolescence migration, and modern PCB rebuild",
    category: "PCB Design",
    tags: ["Reverse Engineering", "BOM Migration", "DFM Rebuild", "STM32"],
    year: "2025",
    status: "Delivered",
    clientType: "Industrial Equipment OEM",
    image: "assets/images/about-lab.jpg",
    gallery: [
      {
        src: "assets/images/about-lab.jpg",
        caption: "Continuity probing, waveform capture, and side-by-side functional validation"
      },
      {
        src: "assets/images/project-motor-controller.jpg",
        caption: "Modernized matte-black replacement PCB engineered as a drop-in mechanical fit"
      }
    ],
    summary:
      "Complete reverse engineering and modernization of an obsolete industrial controller lacking source schematics or Gerbers. Replaced end-of-life semiconductors with long-lifecycle equivalents while preserving exact mechanical drop-in compatibility.",
    highlights: [
      "Non-destructive layer tracing and pin-to-pin schematic reconstruction from a legacy sample unit",
      "Direct migration of discontinued through-hole and IC parts to active SMT equivalents",
      "Identical mounting holes, harness connectors, and electrical interface behavior for zero cabinet rework",
      "Clean, version-controlled EDA source package giving the client full IP ownership going forward"
    ],
    challenge:
      "Critical production equipment risked extended downtime because the original manufacturer discontinued the control board and no design files existed.",
    solution:
      "We systematically reverse-engineered the netlist, characterized analog thresholds and relay timings on the bench, migrated the MCU and power supply to modern low-lead-time silicon, and delivered validated drop-in replacement boards.",
    specs: [
      { label: "Original Board", value: "Discontinued 2-layer legacy PCB" },
      { label: "Modernized Build", value: "4-Layer ENIG FR4, full ground plane" },
      { label: "Mechanical Fit", value: "100% drop-in compatible" },
      { label: "Component Status", value: "10-year+ active lifecycle parts" },
      { label: "EMC Upgrade", value: "Added TVS surge & EMI filtering" },
      { label: "Documentation", value: "Editable schematics, BOM & Gerbers" }
    ],
    deliverables: [
      "Reconstructed Functional Schematic",
      "Obsolescence & Lifecycle BOM Audit",
      "Modernized 4-Layer Replacement PCB",
      "Drop-In Mechanical Fit Verification",
      "Full IP Handover Package"
    ]
  },
  {
    id: "precision-analog-daq-module",
    title: "Low-Noise 8-Channel Precision DAQ",
    subtitle: "Shielded mixed-signal analog front-end for instrumentation and R&D laboratories",
    category: "PCB Design",
    tags: ["6-Layer Mixed-Signal", "24-Bit ADC", "EMI Shielding", "SMA"],
    year: "2026",
    status: "Delivered",
    clientType: "Scientific Instrumentation",
    image: "assets/images/project-daq-blueprint.svg",
    gallery: [
      {
        src: "assets/images/project-daq-blueprint.svg",
        caption: "Shielded multi-cavity analog front-end layout isolating 24-bit differential channels"
      },
      {
        src: "assets/images/about-lab.jpg",
        caption: "Noise floor characterization and channel crosstalk validation"
      }
    ],
    summary:
      "A high-precision, simultaneous-sampling 8-channel data acquisition PCB built for sensitive sensor characterization. Features ultra-low-noise voltage references, shielded analog islands, and differential SMA signal paths.",
    highlights: [
      "Simultaneous 24-bit delta-sigma sampling across 8 fully differential channels with ultra-low crosstalk",
      "Star-ground partitioning and board-level RF shielding cans suppressing digital switching ingress",
      "Precision linear post-regulated rails isolating sensitive op-amp and reference stages",
      "High-speed USB / SPI streaming interface with hardware timestamp synchronization"
    ],
    challenge:
      "Digital clock harmonics from the host FPGA interface were corrupting microvolt-level analog measurements on the client's previous revision.",
    solution:
      "We redesigned the stackup with dedicated solid reference planes, length-matched differential clock/data pairs, cascaded ultra-low-noise LDO filtering, and partitioned solder-down shield cans — dramatically reducing the measured noise floor.",
    specs: [
      { label: "Channels", value: "8× Simultaneous Differential" },
      { label: "ADC Resolution", value: "24-Bit Delta-Sigma" },
      { label: "Sample Rate", value: "Up to 128 kSPS per channel" },
      { label: "Input Connectors", value: "Gold-plated edge-launch SMA" },
      { label: "PCB Stackup", value: "6-Layer FR4, Symmetrical impedance" },
      { label: "Power Architecture", value: "Low-noise split ±5 V & +3.3 V rails" },
      { label: "Shielding", value: "Removable multi-cavity EMI cans" },
      { label: "Host Interface", value: "Isolated SPI + High-Speed USB" }
    ],
    deliverables: [
      "Analog Front-End SPICE Simulations",
      "Noise & Power Integrity Review",
      "6-Layer Controlled-Impedance PCB",
      "Full Fabrication & Assembly Package",
      "Board Bring-Up & Characterization Docs"
    ]
  }
];
