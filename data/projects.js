/**
 * Intronic Labs — Portfolio / Projects Data
 * Source: https://tchiranjeeva.github.io/projects/
 * ---------------------------------------------------------------------------
 * HOW TO ADD A NEW PROJECT:
 *   1. Place project images in assets/images/projects/
 *   2. Duplicate one of the project objects below and give it a unique `id`.
 *   3. Set `featured: true` to display it in the default homepage grid.
 *   4. Save — index.html filters and project.html?id=<slug> update automatically.
 */

window.INTRONIC_PROJECTS = [
  {
    id: "level-2-ev-charger-hardware-design",
    featured: true,
    number: "01",
    title: "Level 2 EV Charger Hardware Design",
    subtitle: "Complete 3-board hardware suite: main controller, 32 A three-phase power input protection, and MOV/GDT surge board",
    category: "EV & Power",
    tags: ["STM32", "4- & 6-Layer PCB", "32 A 3-Phase", "GFI / PEN Fault"],
    year: "2026",
    status: "Production Files",
    clientType: "EV Charging Infrastructure",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/19/level-2-ev-charger-hardware-design.html",
    image: "assets/images/projects/ev-charger-render.png",
    gallery: [
      {
        src: "assets/images/projects/ev-charger-render.png",
        caption: "Level 2 EV Charger main controller board — 3D PCB render"
      },
      {
        src: "assets/images/projects/ev-charger-assembled.jpg",
        caption: "Assembled Level 2 EV Charger controller hardware"
      },
      {
        src: "assets/images/projects/power-input-pcb-photo.jpg",
        caption: "6-layer, 2 oz copper three-phase 32 A AC power input & fault protection board"
      },
      {
        src: "assets/images/projects/mov-pcb-render.png",
        caption: "Input surge protection board with 4× MOVs and GDT secondary stage"
      }
    ],
    summary:
      "A complete hardware suite designed for Level 2 EV charging stations: a 4-layer STM32 main controller board, a connector for a pluggable Linux network module, a 6-layer 2 oz copper three-phase power input board rated up to 32 A AC, and a dedicated MOV/GDT surge protection PCB. Sole PCB designer from schematic to production files.",
    challenge:
      "Level 2 three-phase EV chargers demand strict electrical safety fault detection, high-current thermal routing up to 32 A AC, multi-protocol connectivity, and robust surge clamping inside a compact modular enclosure.",
    solution:
      "Split the system into three purpose-built PCBs: a 4-layer signal-integrity-focused STM32 controller handling CP/PP signaling, GFI self-test, contactor/solenoid drive, and connectivity; a 6-layer 2 oz copper power input stage with onboard 24 V AC-DC, PEN fault, and earth monitoring; and a dedicated MOV + GDT surge board.",
    highlights: [
      "STM32 main controller with Control Pilot (CP) and Proximity Pilot (PP) vehicle communication circuits",
      "Ground Fault Interrupter (GFI) with automatic self-test, plus PEN fault and earth connection detection",
      "Drives main contactor, plug-lock solenoid, LED status strip, buzzer, and installer DIP switches",
      "Connectivity: Ethernet, CAN, RS485 with Power over RS485, 2× current-limited USB, and pluggable Linux network module connector",
      "6-layer 2 oz copper 32 A AC three-phase power input board with onboard 24 V AC-DC supply and MCU-controlled fault relays",
      "Dedicated surge protection board with 4× varistors (MOVs for L1/L2/L3/N) and Gas Discharge Tube (GDT) diversion to earth"
    ],
    specs: [
      { label: "Role", value: "Sole PCB designer (schematic to production files)" },
      { label: "Main Controller MCU", value: "STM32" },
      { label: "Controller Stackup", value: "4-Layer PCB (signal integrity & low EMI)" },
      { label: "Power Input Board", value: "6-Layer PCB, 2 oz copper, up to 32 A AC 3-phase" },
      { label: "Power Rails", value: "24 V input with onboard 12 V, 5 V, 3.3 V regulators" },
      { label: "Safety Systems", value: "GFI self-test, PEN fault, earth detection, MOV + GDT" },
      { label: "Interfaces", value: "Ethernet, CAN, RS485 / PoRS485, 2× USB, Linux SoM header" }
    ],
    deliverables: [
      "Complete Schematics (3 Boards)",
      "4-Layer Controller PCB & Production Files",
      "6-Layer 2 oz Power Input PCB",
      "MOV / GDT Surge Protection PCB",
      "BOM & Assembly Documentation"
    ]
  },
  {
    id: "energy-management-system",
    featured: true,
    number: "02",
    title: "Energy Management System (EMS)",
    subtitle: "Hub controller PCB coordinating multiple EV chargers with Wi-Fi, optional 4G/LoRa, RS485, CAN, and onboard energy metering",
    category: "EV & Power",
    tags: ["ESP32", "Mini PCIe 4G/LoRa", "Energy Meter", "RS485 / CAN"],
    year: "2026",
    status: "Hardware Tested",
    clientType: "EV Charging Hubs",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/18/energy-management-system.html",
    image: "assets/images/projects/ems-controller-top.jpg",
    gallery: [
      {
        src: "assets/images/projects/ems-controller-top.jpg",
        caption: "EMS controller PCB top view render"
      },
      {
        src: "assets/images/projects/ems-controller-assembled.jpg",
        caption: "Assembled, hardware-tested Energy Management System controller"
      }
    ],
    summary:
      "An Energy Management System (EMS) controller PCB designed for EV charging hubs. Sits at the centre of the site to coordinate multiple chargers and link the hub to the cloud over Wi-Fi or optional cellular/LoRa backhaul.",
    challenge:
      "Multi-charger EV sites need centralized power metering, flexible cloud connectivity where Wi-Fi may be unavailable, and reliable wired communication to site chargers with local diagnostics and backup power.",
    solution:
      "Engineered an ESP32-based central controller incorporating an onboard energy meter module, a mini PCIe slot for pluggable 4G or LoRa expansion, wired RS485 and CAN buses, integrated AC-DC supply with battery backup, OLED UI, and dual relay outputs.",
    highlights: [
      "ESP32 controller with Wi-Fi as the primary local-network and cloud link",
      "Onboard mini PCIe slot for optional 4G cellular or LoRa expansion module",
      "Wired RS485 and CAN interfaces for charger coordination and external devices",
      "Integrated energy meter module measuring power entering the charging bay",
      "Onboard AC-DC power supply, DC voltage regulators, and battery backup",
      "Local OLED display, navigation buttons, buzzer, and two relay outputs"
    ],
    specs: [
      { label: "MCU / Wireless", value: "ESP32 (Wi-Fi primary link)" },
      { label: "Expansion Slot", value: "Mini PCIe (optional 4G or LoRa module)" },
      { label: "Field Buses", value: "RS485 and CAN" },
      { label: "Metering", value: "Onboard energy meter module" },
      { label: "Power Supply", value: "AC-DC supply, DC regulators & battery backup" },
      { label: "Local UI / Outputs", value: "OLED display, buttons, buzzer, 2× relays" },
      { label: "Status", value: "Hardware Tested & Verified" }
    ],
    deliverables: [
      "System Schematic & BOM",
      "Multi-Layer EMS Controller PCB Layout",
      "Production & Assembly Files",
      "Hardware Bring-Up & Verification"
    ]
  },
  {
    id: "led-controller-power-over-rs485-flex-strip",
    featured: true,
    number: "03",
    title: "LED Controller with Power over RS485 + Flex LED Strip",
    subtitle: "Single-pair power & data RS485 bias-tee controller driving 172 LEDs across two custom flexible PCB strips",
    category: "Embedded & IoT",
    tags: ["STM32G0", "Power over RS485", "Bias Tee", "Flex PCB"],
    year: "2026",
    status: "Hardware Built",
    clientType: "Connected Lighting Systems",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/17/led-controller-power-over-rs485-flex-strip.html",
    image: "assets/images/projects/rs485-led-controller-board.jpg",
    gallery: [
      {
        src: "assets/images/projects/rs485-led-controller-board.jpg",
        caption: "Compact Power-over-RS485 LED controller board"
      },
      {
        src: "assets/images/projects/rs485-flex-led-strip.jpg",
        caption: "Custom matching 86-LED flexible PCB strip (two strips per controller)"
      }
    ],
    summary:
      "A compact LED controller that receives both DC power and RS485 data over a single two-wire pair using a custom bias tee network, paired with matching 86-LED flexible PCB strips (172 LEDs per controller node).",
    challenge:
      "Minimize cabling complexity in distributed LED installations by carrying both power and high-speed RS485 control data reliably over just two conductors.",
    solution:
      "Designed a custom bias tee network separating DC power and differential RS485 signals into an SN65HVD11HD transceiver, coupled with an STM32G030F6P6 MCU, 74AHCT1G125 3.3 V-to-5 V level shifter, voltage regulation, buzzer output, and custom matching flex LED strips.",
    highlights: [
      "Custom bias tee network carrying power and RS485 data over a single two-wire pair",
      "SN65HVD11HD RS485 transceiver paired with STM32G030F6P6 microcontroller",
      "74AHCT1G125 high-speed level shifter (3.3 V to 5 V) for clean LED data signaling",
      "Integrated voltage regulation and audible buzzer output",
      "Custom flexible LED strip design carrying 86 LEDs (2 strips = 172 LEDs per node)"
    ],
    specs: [
      { label: "Microcontroller", value: "STM32G030F6P6" },
      { label: "Transceiver", value: "SN65HVD11HD (RS485)" },
      { label: "Bus Topology", value: "2-wire Power over RS485 (Bias Tee)" },
      { label: "Level Shifter", value: "74AHCT1G125 (3.3 V → 5 V)" },
      { label: "Flex LED Output", value: "86 LEDs/strip × 2 strips (172 LEDs total)" },
      { label: "Extras", value: "Onboard voltage regulation & buzzer output" }
    ],
    deliverables: [
      "Bias Tee Network & Controller Schematic",
      "Compact Rigid Controller PCB Layout",
      "Custom 86-LED Flex PCB Design",
      "Fabrication & Assembly Outputs"
    ]
  },
  {
    id: "io-controller",
    featured: true,
    number: "04",
    title: "I/O Controller",
    subtitle: "Industrial remote monitoring and digital control PCB with 14 inputs, 7 outputs, W5500 Ethernet, and RS485",
    category: "Embedded & IoT",
    tags: ["AVR128DB48", "W5500 Ethernet", "RS485", "Industrial I/O"],
    year: "2026",
    status: "Assembled & Built",
    clientType: "Industrial Automation",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/16/io-controller.html",
    image: "assets/images/projects/io-controller-render.png",
    gallery: [
      {
        src: "assets/images/projects/io-controller-render.png",
        caption: "Industrial I/O Controller 3D PCB render"
      },
      {
        src: "assets/images/projects/io-controller-assembled.jpg",
        caption: "Assembled I/O Controller board"
      }
    ],
    summary:
      "An industrial I/O controller PCB built for remote monitoring and control of digital signals. Combines 14 digital inputs and 7 digital outputs with wired Ethernet (W5500) and long-distance RS485 communications.",
    challenge:
      "Reliable monitoring and actuation of distributed digital field signals over both local Ethernet networks and electrically noisy long-haul serial lines.",
    solution:
      "Engineered around the AVR128DB48 microcontroller with hardware TCP/IP Ethernet via W5500, an industrial RS485 serial interface, onboard voltage regulation, and input/output protection circuitry.",
    highlights: [
      "AVR128DB48 microcontroller core handling deterministic digital I/O",
      "14 digital input channels and 7 digital output channels",
      "W5500 Ethernet interface for straightforward local-network integration",
      "RS485 serial port for robust communication in noisy industrial environments",
      "Onboard voltage regulation and electrical protection circuitry"
    ],
    specs: [
      { label: "Microcontroller", value: "AVR128DB48" },
      { label: "Digital Inputs", value: "14 channels" },
      { label: "Digital Outputs", value: "7 channels" },
      { label: "Network Interface", value: "W5500 Ethernet" },
      { label: "Serial Interface", value: "RS485 industrial port" },
      { label: "Power", value: "Onboard regulated supply rails + protection" }
    ],
    deliverables: [
      "Schematics & BOM",
      "Industrial I/O PCB Layout",
      "Production & Assembly Files"
    ]
  },
  {
    id: "gps-tracker",
    featured: true,
    number: "05",
    title: "GPS Tracker",
    subtitle: "Miniature wearable equine monitor with nRF52840 BLE, MAX-M10S GNSS, 9-DOF IMU/magnetometer, and AD8232 ECG",
    category: "Embedded & IoT",
    tags: ["nRF52840 BLE", "MAX-M10S GNSS", "AD8232 ECG", "RF Antennas"],
    year: "2026",
    status: "Design Complete",
    clientType: "Wearable Telemetry & Bio-Sensing",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/13/gps-tracker.html",
    image: "assets/images/projects/equine-tracker-render.png",
    gallery: [
      {
        src: "assets/images/projects/equine-tracker-render.png",
        caption: "Miniature equine wearable GPS & biometric tracker PCB render"
      }
    ],
    summary:
      "A miniature wearable tracker designed for equine monitoring. Integrates an nRF52840 BLE SoC, MAX-M10S GNSS receiver, BMI270 6-axis IMU, BMM350 magnetometer, AD8232 ECG front end, 128 Mb SPI flash logging, USB, and Li-Po charging with dual ceramic antennas.",
    challenge:
      "Combine high-sensitivity GNSS positioning, BLE wireless telemetry, 9-DOF motion/gait capture, analog ECG measurement, offline flash storage, and battery charging in a tiny wearable footprint without RF interference.",
    solution:
      "Carefully partitioned analog bio-sensing and digital domains, laid out dual ceramic chip antennas with matched feedlines for BLE and GNSS reception, and integrated Li-Po charging and regulation around the ultra-low-power nRF52840 platform.",
    highlights: [
      "nRF52840 SoC with Bluetooth Low Energy (BLE)",
      "MAX-M10S GNSS receiver for real-time satellite positioning",
      "BMI270 6-axis IMU and BMM350 magnetometer for motion, orientation & gait tracking",
      "AD8232 analog front end for ECG and heart-rate measurement",
      "128 Mb W25Q128JV SPI flash for autonomous offline telemetry logging",
      "Integrated Li-Po charger, voltage regulation, USB interface, and dual tuned ceramic antennas"
    ],
    specs: [
      { label: "MCU / Radio", value: "nRF52840 (Bluetooth Low Energy)" },
      { label: "GNSS Receiver", value: "u-blox MAX-M10S" },
      { label: "Motion Sensors", value: "BMI270 (6-axis IMU) + BMM350 (magnetometer)" },
      { label: "Bio-Sensing", value: "AD8232 ECG analog front end" },
      { label: "Offline Storage", value: "128 Mb W25Q128JV SPI Flash" },
      { label: "Power & I/O", value: "Li-Po charger, voltage regulation, USB" },
      { label: "Antennas", value: "Dual ceramic antennas (BLE & GNSS)" }
    ],
    deliverables: [
      "Wearable Mixed-Signal Schematic",
      "Compact Multi-Layer RF PCB Layout",
      "Dual Ceramic Antenna Routing & Matching",
      "Production BOM & Fabrication Files"
    ]
  },
  {
    id: "motor-controller-pcb-reverse-engineering",
    featured: true,
    number: "06",
    title: "Motor Controller PCB Reverse Engineering",
    subtitle: "Full KiCad reconstruction and modernization of an obsolete marine motor control board with full-bridge driver and isolation",
    category: "Reverse Engineering",
    tags: ["KiCad", "Reverse Engineering", "Full-Bridge Driver", "EOL Migration"],
    year: "2026",
    status: "Design Complete",
    clientType: "Marine & Industrial OEM",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/14/motor-controller-pcb-reverse-engineering.html",
    image: "assets/images/projects/motor-controller-render.png",
    gallery: [
      {
        src: "assets/images/projects/motor-controller-render.png",
        caption: "Reconstructed and modernized boat motor controller PCB in KiCad"
      }
    ],
    summary:
      "Complete reverse engineering and modernization of an obsolete boat motor control board into KiCad, delivering a verified schematic, PCB layout, and updated BOM replacing end-of-life parts with modern equivalents.",
    challenge:
      "An obsolete marine motor control board lacked source schematics and production files while relying on discontinued components — requiring exact electrical equivalence and upgraded serviceability.",
    solution:
      "Traced and verified every connection against the physical board, captured the full design in KiCad around the MC68HC711E9 core, preserved the full-bridge driver with current sensing, isolated feedback, relay switching, and RPM comparator conditioning, and swapped obsolete parts for readily available equivalents.",
    highlights: [
      "Verified net-by-net reverse engineering from physical board into KiCad",
      "MC68HC711E9 microcontroller core with power-on reset supervisor",
      "Full-bridge DC motor driver with real-time current sensing and isolated feedback stage",
      "Main and backup relays for motor, clutch, and redundant system switching",
      "24 V input with dual 12 V / 5 V regulators, backup power path, fuse, and surge clamping",
      "RPM input with comparator conditioning, local/remote inputs, and alarm outputs"
    ],
    specs: [
      { label: "ECAD Tool", value: "KiCad (full schematic, layout & BOM)" },
      { label: "MCU Core", value: "MC68HC711E9" },
      { label: "Motor Stage", value: "Full-bridge DC driver with current sensing" },
      { label: "Isolation", value: "Isolated feedback stage" },
      { label: "Power Input", value: "24 V DC (12 V & 5 V rails + backup path)" },
      { label: "Protection", value: "Input fuse, surge clamping, reset supervisor" }
    ],
    deliverables: [
      "Complete Reconstructed KiCad Schematic",
      "Modernized Replacement PCB Layout",
      "Updated Active-Lifecycle BOM",
      "Production Fabrication Files"
    ]
  },
  {
    id: "rfid-reader-pcb",
    featured: false,
    number: "07",
    title: "RFID Reader PCB",
    subtitle: "Compact 13.56 MHz USB-C RFID reader with custom etched PCB antenna coil, ATmega32U4, LED ring, and ambient LDR",
    category: "PCB Design",
    tags: ["13.56 MHz RFID", "PCB Antenna", "ATmega32U4", "USB Type-C"],
    year: "2026",
    status: "Assembled & Built",
    clientType: "Access Control & Embedded Devices",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/15/rfid-reader-pcb.html",
    image: "assets/images/projects/rfid-reader-render.png",
    gallery: [
      {
        src: "assets/images/projects/rfid-reader-render.png",
        caption: "13.56 MHz RFID Reader PCB render with etched spiral antenna coil"
      },
      {
        src: "assets/images/projects/rfid-reader-assembled.jpg",
        caption: "Assembled USB-C RFID reader board with LED ring and central LDR"
      }
    ],
    summary:
      "A compact 13.56 MHz contactless RFID reader PCB featuring a custom-etched onboard PCB antenna coil and matching network, ATmega32U4 native USB controller, USB Type-C, adaptive-brightness LED ring, and audible buzzer feedback.",
    challenge:
      "Eliminate bulky external antenna assemblies while delivering consistent contactless read range and intuitive visual/audio feedback in changing lighting environments.",
    solution:
      "Designed and tuned the 13.56 MHz spiral PCB antenna coil and matching network directly onto the board, surrounded it with a status LED ring controlled using a central LDR ambient light sensor, and handled host communication natively via ATmega32U4 over USB Type-C.",
    highlights: [
      "Custom-etched 13.56 MHz PCB coil antenna and tuned matching network (no external antenna)",
      "ATmega32U4 microcontroller with native USB Type-C host connectivity",
      "Status LED ring around the antenna with adaptive LDR ambient brightness control",
      "Audible buzzer feedback on successful tag reads",
      "Onboard 3.3 V regulator and programming/debug header"
    ],
    specs: [
      { label: "RF Frequency", value: "13.56 MHz contactless RFID" },
      { label: "Antenna", value: "Etched PCB coil + tuned matching network" },
      { label: "MCU", value: "ATmega32U4 (native USB)" },
      { label: "Host Port", value: "USB Type-C (power & data)" },
      { label: "User Feedback", value: "LED ring, ambient LDR & buzzer" }
    ],
    deliverables: [
      "Antenna & RF Matching Schematic",
      "Compact PCB Layout & Production Files",
      "BOM & Assembly Documentation"
    ]
  },
  {
    id: "stratus-logger",
    featured: false,
    number: "08",
    title: "Stratus Logger",
    subtitle: "Remote LoRa/Sigfox (868 MHz) environmental data logger with Schmitt-trigger rain gauge input, 16-bit ADC, RTC, and microSD",
    category: "Embedded & IoT",
    tags: ["LoRa / Sigfox", "868 MHz", "16-Bit ADC", "ATmega1284P"],
    year: "2026",
    status: "Design Complete",
    clientType: "Remote Environmental Monitoring",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/12/stratus-logger.html",
    image: "assets/images/projects/stratus-logger-render.png",
    gallery: [
      {
        src: "assets/images/projects/stratus-logger-render.png",
        caption: "Stratus Logger remote telemetry PCB render"
      }
    ],
    summary:
      "A rugged remote data logger built around an ATmega1284P microcontroller for sites without Wi-Fi or cellular coverage. Combines Schmitt-trigger tipping-bucket rain gauge conditioning, 16-bit analog acquisition, battery-backed RTC, microSD storage, and 868 MHz LoRa/Sigfox telemetry.",
    challenge:
      "Accurately count slow or noisy rain-gauge pulses and log precision analog sensor readings autonomously at remote off-grid locations with long-range telemetry.",
    solution:
      "Paired a clean Schmitt-trigger pulse conditioner with a 16-bit ADC, coin-cell-backed RTC, local microSD backup, wide-input multi-rail regulation (12 V / 5 V / 3.3 V), and the LSM100A 868 MHz LoRa/Sigfox wireless module.",
    highlights: [
      "ATmega1284P microcontroller with ample flash and RAM for logging firmware",
      "LSM100A LoRa / Sigfox module (868 MHz) for long-range off-grid telemetry",
      "Schmitt trigger pulse conditioning for clean tipping-bucket rain gauge counting",
      "Precision 16-bit ADC for environmental analog sensors",
      "microSD card storage and coin-cell-backed RTC for continuous timestamping"
    ],
    specs: [
      { label: "MCU", value: "ATmega1284P" },
      { label: "Wireless", value: "LSM100A LoRa / Sigfox (868 MHz)" },
      { label: "Analog Input", value: "16-bit precision ADC" },
      { label: "Pulse Input", value: "Schmitt-trigger conditioned" },
      { label: "Storage & Time", value: "microSD slot + battery-backed RTC" },
      { label: "Power Rails", value: "Wide-input regulation (12 V, 5 V, 3.3 V)" }
    ],
    deliverables: [
      "Full Logger Schematic & Power Design",
      "PCB Layout & Production Files",
      "BOM & Documentation"
    ]
  },
  {
    id: "power-distribution-board",
    featured: false,
    number: "09",
    title: "Power Distribution Board",
    subtitle: "Compact 4-layer underwater ROV power board for 4S LiPo, 6 thruster ESC outputs, 5 V buck, and I2C telemetry",
    category: "EV & Power",
    tags: ["4-Layer KiCad", "4S LiPo", "INA226 I2C", "6× ESC Outputs"],
    year: "2026",
    status: "Design Complete",
    clientType: "Underwater Robotics (ROV)",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/11/power-distribution-board.html",
    image: "assets/images/projects/power-distribution-render.png",
    gallery: [
      {
        src: "assets/images/projects/power-distribution-render.png",
        caption: "4-layer ROV Power Distribution Board 3D render"
      },
      {
        src: "assets/images/projects/power-distribution-layout.png",
        caption: "High-current copper plane layout in KiCad"
      }
    ],
    summary:
      "A compact 4-layer KiCad power distribution board engineered for a remotely operated underwater vehicle (ROV). Distributes protected 4S LiPo power (14.8 V) to six thruster ESCs, switched LED lights, a 5 V regulated rail for Raspberry Pi and PCA9685 PWM control, and real-time I2C power telemetry.",
    challenge:
      "Deliver high-current power safely across six brushless thruster ESCs and compute electronics inside a tight sealed ROV hull with real-time battery monitoring.",
    solution:
      "Designed heavy-current 4-layer copper planes with XT90 input, reverse polarity and TVS transient protection, six XT30 ESC ports, MOSFET-switched lighting, high-efficiency 5 V buck regulation, and an INA226 voltage/current telemetry monitor over I2C.",
    highlights: [
      "4S LiPo (14.8 V) input via high-current XT90 connector",
      "Reverse polarity and transient voltage (TVS) surge protection",
      "Six XT30 outputs for brushless thruster ESCs plus MOSFET-switched LED lighting",
      "High-efficiency 5 V buck regulator powering Raspberry Pi and PCA9685 PWM module",
      "INA226 real-time voltage and current monitoring over I2C",
      "4-layer KiCad layout optimized for heavy-current planes and thermal dissipation"
    ],
    specs: [
      { label: "Battery Input", value: "4S LiPo (14.8 V) via XT90" },
      { label: "Outputs", value: "6× XT30 ESC ports, switched LED, 5 V buck" },
      { label: "Telemetry", value: "INA226 voltage & current over I2C" },
      { label: "Protections", value: "Reverse polarity + TVS surge clamping" },
      { label: "Stackup", value: "4-Layer KiCad PCB" }
    ],
    deliverables: [
      "KiCad Schematic & 4-Layer PCB",
      "Heavy-Current Plane & Thermal Design",
      "Fabrication Files & BOM"
    ]
  },
  {
    id: "touch-controlled-flex-led-strip",
    featured: false,
    number: "10",
    title: "Touch Controlled Flex LED Strip",
    subtitle: "ESP32-S3 USB-C & LiPo controller connected via FPC to an ultra-thin flex LED strip with capacitive touch controls",
    category: "Embedded & IoT",
    tags: ["ESP32-S3", "Flex PCB (FPC)", "Capacitive Touch", "LiPo Charger"],
    year: "2026",
    status: "Design Complete",
    clientType: "Wearable & Interactive Lighting",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/10/touch-controlled-flex-led-strip.html",
    image: "assets/images/projects/flex-touch-controller-render.png",
    gallery: [
      {
        src: "assets/images/projects/flex-touch-controller-render.png",
        caption: "ESP32-S3 rigid controller board with USB-C and LiPo management"
      },
      {
        src: "assets/images/projects/flex-touch-strip-render.png",
        caption: "Ultra-thin flexible PCB strip carrying addressable LEDs and touch pads"
      }
    ],
    summary:
      "An interactive rigid-plus-flex lighting system pairing an ESP32-S3 USB-C/LiPo controller board with an ultra-thin FPC-connected flexible strip integrating addressable RGB LEDs and capacitive touch pads for live pattern, brightness, and speed control.",
    challenge:
      "Build a portable, ultra-thin, wearable-friendly lighting assembly combining wireless control, rechargeable battery power, 5 V LED driving, and responsive onboard touch input.",
    solution:
      "Separated compute and power onto a compact ESP32-S3 rigid PCB with USB-C, USB-to-serial, LiPo charging/power path, and level shifting, linked via FPC cable to a lightweight flexible PCB strip carrying both addressable LEDs and capacitive touch sensors.",
    highlights: [
      "ESP32-S3 microcontroller with native USB and wireless connectivity",
      "USB Type-C port with onboard USB-to-serial firmware upload interface",
      "LiPo battery charger, power path, and voltage regulation for portable use",
      "High-speed 3.3 V-to-5 V level shifter for addressable RGB LEDs",
      "Ultra-thin FPC-connected flexible PCB strip with integrated capacitive touch sensors"
    ],
    specs: [
      { label: "MCU", value: "ESP32-S3" },
      { label: "Interconnect", value: "FPC flexible cable" },
      { label: "Input Interface", value: "On-strip capacitive touch sensors" },
      { label: "Power", value: "USB Type-C + LiPo charger & power path" },
      { label: "LED Drive", value: "Level-shifted 5 V addressable RGB" }
    ],
    deliverables: [
      "Rigid ESP32-S3 Controller PCB",
      "Ultra-Thin Flex LED + Touch Strip PCB",
      "Production Files & BOM"
    ]
  },
  {
    id: "diesel-heater-controller",
    featured: false,
    number: "11",
    title: "Diesel Heater Controller",
    subtitle: "Split-board ESP32 heater controller with Bluetooth remote app link, I2C OLED display, RTC scheduling, and 1-wire probe",
    category: "Embedded & IoT",
    tags: ["ESP32", "Bluetooth HC-05", "OLED UI", "Split-Board PCB"],
    year: "2026",
    status: "Design Complete",
    clientType: "Automotive & Off-Grid Heating",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/09/diesel-heater-controller.html",
    image: "assets/images/projects/diesel-heater-front.png",
    gallery: [
      {
        src: "assets/images/projects/diesel-heater-front.png",
        caption: "Diesel Heater Controller front PCB view"
      },
      {
        src: "assets/images/projects/diesel-heater-back.png",
        caption: "Diesel Heater Controller back PCB view"
      }
    ],
    summary:
      "A modular split-board ESP32 controller for diesel heaters featuring heater serial bus interfacing, HC-05 Bluetooth smartphone control, I2C OLED display and button interface, 1-wire digital temperature sensing, RTC scheduling, and EEPROM settings persistence.",
    challenge:
      "Package local display controls, wireless phone connectivity, persistent scheduling, and wide-input heater power cleanly inside a compact enclosure.",
    solution:
      "Split the hardware into a main controller PCB and a dedicated display/button board so it mounts seamlessly into tight housings, powered directly from the heater supply with onboard wide-input regulation and debug headers.",
    highlights: [
      "ESP32 dual-core controller with serial heater communication interface",
      "HC-05 Bluetooth module for wireless smartphone monitoring and control",
      "Split-board architecture: main controller board + compact display/button board",
      "I2C OLED display, push-button panel, and 1-wire digital temperature probe input",
      "RTC and EEPROM for time-based scheduling and persistent settings"
    ],
    specs: [
      { label: "MCU", value: "ESP32 dual-core module" },
      { label: "Wireless", value: "HC-05 Bluetooth module" },
      { label: "Display / UI", value: "I2C OLED + push buttons" },
      { label: "Sensor", value: "1-wire digital temperature probe" },
      { label: "Timing & Memory", value: "RTC + persistent EEPROM" }
    ],
    deliverables: [
      "Main Controller & UI Board Schematics",
      "Split-Board PCB Layouts",
      "Fabrication & BOM Package"
    ]
  },
  {
    id: "sensor-controller",
    featured: false,
    number: "12",
    title: "Sensor Controller",
    subtitle: "Industrial ESP32 automation controller reading flow, seed, and load-cell weight sensors while driving steppers & solenoids over CAN",
    category: "Embedded & IoT",
    tags: ["ESP32", "CAN Bus", "Load Cell Amp", "Stepper / Solenoid"],
    year: "2026",
    status: "Design Complete",
    clientType: "Agri-Tech & Industrial Automation",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/08/sensor-controller.html",
    image: "assets/images/projects/sensor-controller-render.png",
    gallery: [
      {
        src: "assets/images/projects/sensor-controller-render.png",
        caption: "Industrial ESP32 Sensor Controller PCB render"
      }
    ],
    summary:
      "An ESP32-based industrial automation controller built to read flow, optical seed, and load-cell weight sensors while driving a stepper motor and power solenoid, networked over CAN bus.",
    challenge:
      "Combine precision analog load-cell sensing, optical/flow pulse inputs, high-power actuator drivers, and four regulated voltage rails from dual 12 V/24 V field supplies.",
    solution:
      "Integrated a load-cell instrumentation amplifier, bidirectional 3.3 V/5 V level shifting, dedicated stepper and solenoid drivers, CAN transceiver, USB-C debug interface, automotive fuse protection, and spare expansion I/O.",
    highlights: [
      "ESP32 controller with USB Type-C programming/debug and CAN bus networking",
      "Precision load-cell instrumentation amplifier plus flow and optical seed sensor inputs",
      "Onboard stepper motor driver and power solenoid driver outputs",
      "Dual 12 V / 24 V fused inputs producing 12 V, 8 V, 5 V, and 3.3 V regulated rails",
      "Bidirectional 3.3 V ↔ 5 V level shifting, indicator LEDs, buttons, and spare GPIO/analog headers"
    ],
    specs: [
      { label: "MCU", value: "ESP32" },
      { label: "Network", value: "CAN bus + USB Type-C serial" },
      { label: "Sensors", value: "Load cell amp, flow & optical seed sensors" },
      { label: "Actuators", value: "Stepper motor driver + solenoid driver" },
      { label: "Power Input", value: "12 V & 24 V (fused) → 12/8/5/3.3 V rails" }
    ],
    deliverables: [
      "Automation Controller Schematic",
      "Multi-Rail PCB Layout & BOM",
      "Production Fabrication Files"
    ]
  },
  {
    id: "ble-beacon",
    featured: false,
    number: "13",
    title: "BLE Beacon",
    subtitle: "Ultra-compact CR2032 coin-cell nRF52840 Bluetooth Low Energy beacon with motion wake-up accelerometer",
    category: "Embedded & IoT",
    tags: ["nRF52840", "CR2032 Coin Cell", "I2C Accelerometer", "Low Power"],
    year: "2026",
    status: "Design Complete",
    clientType: "Asset Tracking & Smart Tags",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/07/ble-beacon.html",
    image: "assets/images/projects/ble-beacon-front.png",
    gallery: [
      {
        src: "assets/images/projects/ble-beacon-front.png",
        caption: "Ultra-compact BLE Beacon front view"
      },
      {
        src: "assets/images/projects/ble-beacon-back.png",
        caption: "BLE Beacon back view with CR2032 coin cell holder"
      }
    ],
    summary:
      "A miniature, coin-cell-powered Bluetooth Low Energy beacon built around an nRF52840 wireless module and an ultra-low-power I2C accelerometer that wakes the beacon via motion interrupt.",
    challenge:
      "Maximize battery longevity from a single CR2032 coin cell while retaining responsive motion-triggered BLE advertising and easy firmware programming.",
    solution:
      "Minimized BOM component count around an integrated nRF52840 module, paired with an I2C wake-on-motion accelerometer, SMD CR2032 holder, slide power switch, SWD header, and enclosure mounting holes.",
    highlights: [
      "nRF52840-based Bluetooth Low Energy wireless module",
      "Ultra-low-power I2C accelerometer with configurable motion wake-up interrupt",
      "Onboard SMD CR2032 coin-cell holder and sub-miniature slide switch",
      "SWD programming/debug header and integrated mounting holes"
    ],
    specs: [
      { label: "MCU / Radio", value: "nRF52840 BLE module" },
      { label: "Sensor", value: "Low-power I2C accelerometer (interrupt)" },
      { label: "Battery", value: "CR2032 coin cell (SMD holder)" },
      { label: "Debug", value: "SWD header + slide power switch" }
    ],
    deliverables: [
      "Ultra-Low-Power Schematic & BOM",
      "Compact Beacon PCB Layout",
      "Production Files"
    ]
  },
  {
    id: "5v-buck-converter",
    featured: false,
    number: "14",
    title: "5V Buck Converter",
    subtitle: "Compact high-current step-down module converting 9–15 V battery inputs to 5 V @ 8 A with full input protection",
    category: "EV & Power",
    tags: ["5 V / 8 A Buck", "9–15 V DC", "TVS + Reverse Pol", "Low Ripple"],
    year: "2026",
    status: "Design Complete",
    clientType: "Robotics & Embedded Power",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/06/5v-buck-converter.html",
    image: "assets/images/projects/5v-buck-converter-render.png",
    gallery: [
      {
        src: "assets/images/projects/5v-buck-converter-render.png",
        caption: "Compact 5 V / 8 A step-down buck converter PCB render"
      }
    ],
    summary:
      "A compact step-down buck converter turning a 9–15 V battery supply into a regulated 5 V output at up to 8 A continuous — built to power single-board computers, cameras, and high-current 5 V electronics from a 12 V battery.",
    challenge:
      "Deliver clean, low-ripple 8 A current in a tiny footprint while surviving battery reversal mistakes and automotive-style voltage transients.",
    solution:
      "Incorporated an automotive-grade fuse, fast TVS surge diode, low-loss P-channel MOSFET reverse polarity protection, low-ESR ceramic input/output capacitance, and dedicated Vin/Vout/GND validation test points.",
    highlights: [
      "9–15 V DC wide input stepped down to regulated 5 V @ up to 8 A continuous",
      "Automotive-grade fuse and high-speed TVS surge clamping",
      "Low-loss P-channel MOSFET reverse polarity protection",
      "Low-ESR ceramic capacitors for low ripple and dedicated validation test points"
    ],
    specs: [
      { label: "Input Range", value: "9–15 V DC" },
      { label: "Output", value: "5 V DC regulated @ up to 8 A continuous" },
      { label: "Protection", value: "Fuse, TVS diode, P-MOSFET reverse polarity" },
      { label: "Testability", value: "Vin, Vout & GND test points" }
    ],
    deliverables: [
      "Power Converter Schematic & BOM",
      "High-Current Buck PCB Layout",
      "Fabrication Files"
    ]
  },
  {
    id: "2s-lipo-charger-12v-boost",
    featured: false,
    number: "15",
    title: "2S Li-Po Charger and 12V Boost Converter",
    subtitle: "4-layer KiCad power board combining USB-C 2S balanced Li-Po charging, I2C telemetry, NTC protection, and 12 V boost output",
    category: "EV & Power",
    tags: ["2S Li-Po", "USB Type-C", "12 V Boost", "4-Layer KiCad"],
    year: "2026",
    status: "Design Complete",
    clientType: "Portable Battery Power",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/05/2s-lipo-charger-12v-boost.html",
    image: "assets/images/projects/2s-lipo-charger-boost-render.png",
    gallery: [
      {
        src: "assets/images/projects/2s-lipo-charger-boost-render.png",
        caption: "4-layer 2S Li-Po balanced charger and 12 V boost PCB render"
      }
    ],
    summary:
      "A compact 4-layer power board that charges a 2-cell (2S) Li-Po battery with balanced cell management from USB Type-C and boosts pack voltage to a stable 12 V barrel-jack output for portable routers and electronics.",
    challenge:
      "Safely charge series lithium cells from standard 5 V USB-C while outputting a clean, thermally stable 12 V rail inside a compact enclosure.",
    solution:
      "Built around a dedicated I2C-configurable 2S balance charger IC with NTC thermal monitoring and input fusing, feeding a high-efficiency synchronous boost converter on a 4-layer KiCad board with continuous ground planes and thermal vias.",
    highlights: [
      "USB Type-C 5 V input with 2S Li-Po balanced charging for cell longevity",
      "I2C interface for charger configuration and telemetry",
      "NTC thermistor battery thermal protection and input fuse",
      "High-efficiency synchronous boost converter outputting regulated 12 V barrel jack",
      "4-layer KiCad PCB with continuous ground planes and thermal vias"
    ],
    specs: [
      { label: "Charge Input", value: "USB Type-C (5 V)" },
      { label: "Battery", value: "2-cell (2S) Li-Po, balanced" },
      { label: "Output", value: "Regulated 12 V DC barrel jack" },
      { label: "Monitoring", value: "I2C charger telemetry + NTC thermistor" },
      { label: "Stackup", value: "4-Layer KiCad PCB" }
    ],
    deliverables: [
      "KiCad Schematic & BOM",
      "4-Layer Thermal PCB Layout",
      "Production Fabrication Package"
    ]
  },
  {
    id: "pcb-add-on",
    featured: false,
    number: "16",
    title: "EV Control Pilot PCB Add-On",
    subtitle: "Custom-shaped castellated upgrade PCB adding J1772 Control Pilot PWM, ADC sensing, isolated ±12 V, and RS485 without redesigning the host",
    category: "EV & Power",
    tags: ["Castellated PCB", "EV Control Pilot", "Isolated ±12 V", "RS485"],
    year: "2026",
    status: "Assembled & Built",
    clientType: "EV Hardware Upgrade",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/02/pcb-add-on.html",
    image: "assets/images/projects/pcb-addon-render.png",
    gallery: [
      {
        src: "assets/images/projects/pcb-addon-render.png",
        caption: "Custom-routed castellated EV Control Pilot add-on PCB render"
      },
      {
        src: "assets/images/projects/pcb-addon-assembled.jpg",
        caption: "Add-on board soldered directly onto the host hardware"
      }
    ],
    summary:
      "A custom-shaped upgrade daughterboard that solders directly onto an existing host board via castellated holes — adding EV J1772 Control Pilot (CP) PWM generation, ADC measurement, isolated ±12 V rails, RS485, and NTC sensing in minutes without a full host respin.",
    challenge:
      "Add full EV Control Pilot signaling, isolated dual-rail power, and RS485 to existing production hardware without incurring the time and cost of redesigning the main PCB.",
    solution:
      "Precision-routed a custom board outline clearing adjacent host components and connectors, using castellated edge pads to drop straight onto existing pins while integrating the CP PWM/ADC stage, isolated +12 V/−12 V supply, RS485 transceiver, and thermistor input.",
    highlights: [
      "Direct castellation soldering onto existing host hardware (no host redesign)",
      "J1772 Control Pilot (CP) PWM generation and ADC voltage feedback",
      "Isolated dual-rail (+12 V / −12 V) supply for bidirectional CP signaling",
      "RS485 communication and NTC thermistor thermal monitoring",
      "Custom mechanical board outline routed around existing host components"
    ],
    specs: [
      { label: "Mounting", value: "Castellated edge pads (drop-in upgrade)" },
      { label: "EV Function", value: "J1772 Control Pilot PWM + ADC sensing" },
      { label: "Power Stage", value: "Isolated +12 V / −12 V dual rail" },
      { label: "Interfaces", value: "RS485 + NTC thermistor + host header" }
    ],
    deliverables: [
      "Custom-Outline Add-On Schematic",
      "Mechanical Fit & Castellated PCB Layout",
      "Production Files & BOM"
    ]
  },
  {
    id: "linear-voltage-regulators",
    featured: false,
    number: "17",
    title: "Linear Voltage Regulators",
    subtitle: "Two low-noise adjustable benchtop linear power supplies with external pass transistors, current limiting, and meter outputs",
    category: "PCB Design",
    tags: ["Linear PSU", "Low Noise", "Op-Amp Loop", "Current Limit"],
    year: "2026",
    status: "Design Complete",
    clientType: "Lab & Bench Equipment",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/01/linear-voltage-regulators.html",
    image: "assets/images/projects/linear-regulator-v1.png",
    gallery: [
      {
        src: "assets/images/projects/linear-regulator-v1.png",
        caption: "Version 1: Linear regulator IC with external TO-3 pass transistor"
      },
      {
        src: "assets/images/projects/linear-regulator-v2.png",
        caption: "Version 2: Precision op-amp feedback loop with current-sense telemetry"
      }
    ],
    summary:
      "Two precision adjustable linear bench power supply PCBs designed for quiet, ultra-low-ripple power during sensitive analog, RF, and microcontroller debugging.",
    challenge:
      "Switching bench supplies introduce high-frequency ripple that interferes with precision analog and RF bring-up; labs need clean, heatsink-ready linear regulation with adjustable current limiting.",
    solution:
      "Developed two distinct architectures: Version 1 combining an adjustable linear regulator IC with an external TO-3 pass transistor, and Version 2 using a precision op-amp feedback loop, low-drift reference, current-sense resistor, and panel-meter telemetry outputs.",
    highlights: [
      "AC-to-DC rectification with heavy capacitive smoothing and input fuse protection",
      "V1: Adjustable linear regulator IC + external TO-3 pass transistor for higher current",
      "V2: Op-amp feedback loop with precision voltage reference and current-sense shunt",
      "Independent potentiometers for voltage and current-limit setting + heatsink layout"
    ],
    specs: [
      { label: "Topologies", value: "V1: Regulator + TO-3 | V2: Op-amp feedback" },
      { label: "Input", value: "AC input (rectified & smoothed)" },
      { label: "Controls", value: "Adjustable voltage & current limit pots" },
      { label: "Extras", value: "Fuse, LED indicator, panel meter outputs (V2)" }
    ],
    deliverables: [
      "Dual-Revision PSU Schematics",
      "Heatsink-Ready PCB Layouts",
      "BOM & Production Outputs"
    ]
  },
  {
    id: "circular-led-board",
    featured: false,
    number: "18",
    title: "Circular LED Board",
    subtitle: "Compact automotive-ready circular RGB/indicator LED PCB with 9 V LDO regulation and TVS load-dump protection",
    category: "PCB Design",
    tags: ["Automotive", "TVS Protection", "9 V LDO", "Circular PCB"],
    year: "2026",
    status: "Design Complete",
    clientType: "Automotive Indicators",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/03/circular-led-board.html",
    image: "assets/images/projects/circular-led-board.png",
    gallery: [
      {
        src: "assets/images/projects/circular-led-board.png",
        caption: "Circular automotive LED indicator PCB render"
      }
    ],
    summary:
      "A compact circular LED indicator PCB built for harsh 12 V / 24 V automotive electrical environments, featuring an onboard 9 V LDO regulator, TVS transient protection, five indicator LEDs with individual ballast resistors, and central mounting.",
    challenge:
      "Fit multi-color status LEDs reliably inside a compact round housing while surviving automotive load-dump spikes and inductive transients.",
    solution:
      "Engineered a round PCB with central mounting hole, generous harness solder pads, TVS spike clamping, 9 V low-dropout regulation, and five individually ballasted red/green/blue indicator LEDs.",
    highlights: [
      "TVS diode protection handling harsh 12 V / 24 V automotive transients",
      "Onboard low-dropout (LDO) regulator generating a stable 9 V LED rail",
      "Five multi-color LEDs with independent current-limiting resistors",
      "Circular form factor with central mounting hole and field solder pads"
    ],
    specs: [
      { label: "Environment", value: "12 V / 24 V automotive DC" },
      { label: "Regulation", value: "Onboard 9 V LDO" },
      { label: "Protection", value: "TVS transient clamping" },
      { label: "Form Factor", value: "Circular PCB, central mount hole" }
    ],
    deliverables: [
      "Automotive LED Schematic",
      "Circular PCB Layout & Production Files"
    ]
  },
  {
    id: "medi-box",
    featured: false,
    number: "19",
    title: "Medi Box",
    subtitle: "Smart medication reminder device with ATmega328p, RTC alarm scheduling, 16×2 LCD, push-button panel, and manual-dismiss buzzer",
    category: "PCB Design",
    tags: ["ATmega328p", "EasyEDA", "2-Layer PCB", "RTC & LCD"],
    year: "2026",
    status: "Prototype Built",
    clientType: "Consumer Healthcare",
    sourceUrl: "https://tchiranjeeva.github.io/2026/11/04/medi-box.html",
    image: "assets/images/projects/medi-box-board.jpeg",
    gallery: [
      {
        src: "assets/images/projects/medi-box-board.jpeg",
        caption: "Medi Box assembled 2-layer PCB"
      },
      {
        src: "assets/images/projects/medi-box-prototype.jpeg",
        caption: "Complete Medi Box working prototype with 16×2 LCD"
      }
    ],
    summary:
      "A smart medicine carriage and schedule reminder built around an ATmega328p microcontroller. Features customizable date/time alarms, a 16×2 character LCD, 4-button interface, and an audible buzzer requiring manual confirmation to silence.",
    challenge:
      "Create an intuitive, dependable, portable daily medication reminder that reinforces dose adherence without requiring smartphones or complex apps.",
    solution:
      "Designed a compact 2-layer EasyEDA PCB combining an ATmega328p, RTC alarm scheduling, 16×2 LCD, 4-button navigation panel, buzzer, and dual 9 V battery or DC adapter power.",
    highlights: [
      "ATmega328p microcontroller core with RTC multi-dose alarm scheduling",
      "Audible buzzer requiring manual deactivation to reinforce adherence",
      "4-button user control panel and 16×2 character LCD display",
      "Compact 2-layer EasyEDA PCB powered by 9 V battery or DC adapter"
    ],
    specs: [
      { label: "MCU", value: "ATmega328p" },
      { label: "Display & UI", value: "16×2 character LCD + 4 push buttons" },
      { label: "Power", value: "9 V battery or regulated DC adapter" },
      { label: "PCB Tool", value: "EasyEDA (2-layer layout)" }
    ],
    deliverables: [
      "EasyEDA Schematic & 2-Layer PCB",
      "Assembled Prototype Build"
    ]
  }
];
