/**
 * Intronic Labs — Proprietary Hardware Products Data
 * ---------------------------------------------------------------------------
 * HOW TO ADD A NEW PRODUCT:
 *   1. Place product studio images in assets/images/ (16:9 ratio recommended).
 *   2. Duplicate a product object below with a unique `id` (URL slug).
 *   3. Set `status` to "Available", "Pre-Order", "Pilot Batch", or "In Development".
 *   4. Set `priceLabel` (e.g. "$149" or "Request Quote") — structured for easy
 *      future transition into online product sales and manufacturing fulfillment.
 */

window.INTRONIC_PRODUCTS = [
  {
    id: "il-core-s3",
    sku: "IL-SOM-S301",
    name: "IL-Core S3",
    tagline: "Compact Castellated Wireless System-on-Module",
    category: "Core Modules",
    status: "Pilot Batch",
    priceLabel: "Request Quote",
    leadTime: "2–3 Weeks (Sample Qty)",
    image: "assets/images/product-il-core.jpg",
    gallery: [
      {
        src: "assets/images/product-il-core.jpg",
        caption: "IL-Core S3 module featuring RF shield can and gold-plated castellated pads"
      },
      {
        src: "assets/images/project-motor-controller.jpg",
        caption: "Multi-layer internal routing engineered for clean carrier-board integration"
      }
    ],
    summary:
      "A pre-engineered, production-ready wireless compute module designed to slash months off your IoT product development cycle. Reflow-solderable onto custom carrier PCBs with exposed high-speed peripherals, integrated antenna matching, and power management.",
    features: [
      "Dual-core wireless MCU with Wi-Fi 6/BLE or Wi-Fi/BLE + 16 MB Flash & 8 MB PSRAM options",
      "Gold-plated 1.27 mm castellated edge pads for effortless SMT reflow or hand prototyping",
      "Integrated RF shield and pre-tuned antenna / u.FL external connector option",
      "Industrial-grade LDO power domain with hardware watchdog and brownout supervisor",
      "Open KiCad & Altium carrier-board reference footprints provided for instant design-in"
    ],
    applications: [
      "Smart Industrial HMIs & Controllers",
      "Connected Home & Building Automation",
      "Portable Test & Lab Instruments",
      "Rapid Proof-of-Concept Hardware"
    ],
    specs: [
      { label: "Module Footprint", value: "26 × 22 × 3.2 mm" },
      { label: "Pad Pitch", value: "1.27 mm castellated (ENIG gold)" },
      { label: "Supply Voltage", value: "3.0–3.6 V DC regulated" },
      { label: "Wireless", value: "2.4 GHz Wi-Fi & Bluetooth LE 5.x" },
      { label: "Interfaces", value: "SPI, I²C, UART, CAN, USB, ADC, PWM" },
      { label: "Operating Temp", value: "-40 °C to +85 °C" },
      { label: "RF Option", value: "PCB/Chip antenna or u.FL" },
      { label: "SDK Support", value: "ESP-IDF, FreeRTOS, C/C++" }
    ],
    roadmapNote:
      "Volume tape-and-reel packaging and custom pre-flashed firmware provisioning available for OEM orders."
  },
  {
    id: "il-sense-x1",
    sku: "IL-IOT-X100",
    name: "IL-Sense X1",
    tagline: "Rugged Industrial Wireless Telemetry Node",
    category: "IoT Devices",
    status: "In Development",
    priceLabel: "Pre-Order Enquiry",
    leadTime: "Q2 Pilot Release",
    image: "assets/images/product-il-sense-blueprint.svg",
    gallery: [
      {
        src: "assets/images/product-il-sense-blueprint.svg",
        caption: "CAD enclosure blueprint featuring machined mounting ears and diffused LED status ring"
      },
      {
        src: "assets/images/project-rf-sensor.jpg",
        caption: "Internal ultra-low-power wireless PCB architecture"
      }
    ],
    summary:
      "A sleek, field-ready telemetry unit built for remote equipment monitoring, cold-chain logistics, and smart facility sensing. Housed in CNC-machined anodized aluminum with modular plug-in sensor support and encrypted cloud uplinks.",
    features: [
      "Machined charcoal aluminum chassis designed for dust, vibration, and thermal resilience",
      "Swappable sensor interface supporting Modbus RS-485, 4–20 mA loops, and digital I²C probes",
      "Integrated LED status ring for instant commissioning and link-health feedback",
      "Configurable uplink intervals over LoRaWAN or optional LTE-M cellular backhaul",
      "Local non-volatile logging prevents data gaps during temporary network outages"
    ],
    applications: [
      "Cold-Chain & Warehouse Monitoring",
      "Pump, Generator & HVAC Telemetry",
      "Solar Microgrid Instrumentation",
      "Environmental & Smart Site Sensing"
    ],
    specs: [
      { label: "Enclosure", value: "CNC Anodized Aluminum, flush glass lens" },
      { label: "Connectivity", value: "LoRaWAN 868/915 MHz (LTE-M variant planned)" },
      { label: "Input Channels", value: "RS-485, 4–20 mA, 0–10 V, Temp/RH" },
      { label: "Power Options", value: "External 9–24 V DC or primary Li-SOCl2" },
      { label: "Data Buffer", value: "16 MB onboard flash ring buffer" },
      { label: "Security", value: "Hardware-backed AES-128 / TLS" },
      { label: "Mounting", value: "Flange ears, magnetic, or DIN bracket" },
      { label: "Status Indicator", value: "Programmable RGB/cyan light ring" }
    ],
    roadmapNote:
      "Early-access OEM partners can request custom sensor front-ends and white-label enclosure branding."
  },
  {
    id: "il-power-mini",
    sku: "IL-LAB-P200",
    name: "IL-Power Mini",
    tagline: "Programmable USB-PD Benchtop Power Analyzer",
    category: "Lab Instruments",
    status: "In Development",
    priceLabel: "Early Access",
    leadTime: "Join Waitlist",
    image: "assets/images/product-il-power.jpg",
    gallery: [
      {
        src: "assets/images/product-il-power.jpg",
        caption: "Compact wedge chassis with crisp OLED live waveform readout and rotary encoder"
      },
      {
        src: "assets/images/about-lab.jpg",
        caption: "Engineered for real-world embedded bring-up and low-power profiling"
      }
    ],
    summary:
      "An ultra-compact programmable DC power supply and precision current analyzer tailored for embedded engineers. Powered via USB-C PD, it delivers clean regulated rails while graphing real-time voltage, current, and sleep-to-active power spikes.",
    features: [
      "USB-C PD 3.1 input converted to programmable 1.0–24 V low-ripple DC output",
      "Auto-ranging shunt measurement capturing µA sleep draw through multi-amp TX bursts",
      "Crisp angled OLED readout with live voltage/current curve and rotary encoder control",
      "Hardware-enforced over-current latch protecting prototype boards during first bring-up",
      "USB-C data telemetry streaming for automated CI hardware-in-the-loop (HIL) testing"
    ],
    applications: [
      "IoT Battery-Life & Sleep Profiling",
      "First-Article PCB Smoke Testing",
      "Portable Field Service Diagnostics",
      "Automated Production Test Benches"
    ],
    specs: [
      { label: "Input Supply", value: "USB-C PD (up to 28 V / 100 W)" },
      { label: "Output Range", value: "1.0–24.0 V DC, 10 mV steps" },
      { label: "Max Output Current", value: "3.0 A continuous (4.0 A peak)" },
      { label: "Current Measurement", value: "1 µA resolution auto-ranging" },
      { label: "Display", value: "High-contrast 2.0″ OLED waveform UI" },
      { label: "Terminals", value: "4 mm gold-plated safety banana jacks" },
      { label: "Host API", value: "USB-CDC Serial / Python CLI" },
      { label: "Body", value: "CNC matte-black aluminum wedge" }
    ],
    roadmapNote:
      "Designed internally for our own lab workflow and preparing for limited batch release to engineering teams worldwide."
  }
];
