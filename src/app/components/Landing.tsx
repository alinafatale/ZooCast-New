import { useState, useEffect } from "react";
import {
  Thermometer, Droplets, CloudRain, Gauge, Wind, Activity,
  AlertTriangle, BarChart3, Globe, Bell,
  FileText, LayoutDashboard, ArrowRight, Check, Wifi,
  Server, Clock, Lock, User, Radio, Layers, Cpu, Eye,
  MapPin, Leaf, TrendingUp, UserCheck, ShieldCheck, Menu, X,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from "recharts";

// ── Static data ────────────────────────────────────────────────────────────

const TREND_DATA = [
  { time: "00:00", Temperature: 24.2, Humidity: 68, GasLevel: 310 },
  { time: "04:00", Temperature: 23.1, Humidity: 73, GasLevel: 308 },
  { time: "08:00", Temperature: 26.3, Humidity: 65, GasLevel: 335 },
  { time: "12:00", Temperature: 29.8, Humidity: 58, GasLevel: 360 },
  { time: "16:00", Temperature: 28.4, Humidity: 62, GasLevel: 340 },
  { time: "20:00", Temperature: 26.2, Humidity: 66, GasLevel: 318 },
  { time: "23:59", Temperature: 25.3, Humidity: 68, GasLevel: 312 },
];

const STARS = Array.from({ length: 65 }, (_, i) => ({
  id: i,
  size: ((i * 37 + 13) % 3) + 1,
  top: ((i * 73 + 17) % 58) + 2,
  left: ((i * 53 + 29) % 98) + 1,
  opacity: (((i * 41 + 7) % 6) * 0.1 + 0.15).toFixed(2),
}));

// ── Shared helpers ─────────────────────────────────────────────────────────

const HEADING = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

function PawLogo({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
      <ellipse cx="9" cy="4.5" rx="2.1" ry="2.6" />
      <ellipse cx="15" cy="4.5" rx="2.1" ry="2.6" />
      <ellipse cx="5.2" cy="9.2" rx="2.1" ry="2.6" />
      <ellipse cx="18.8" cy="9.2" rx="2.1" ry="2.6" />
      <path d="M12 9.5c-3.8 0-6.5 2.8-6.5 5.8 0 2.2 1.5 4.8 3.2 5.4.9.3 2 .5 3.3.5s2.4-.2 3.3-.5c1.7-.6 3.2-3.2 3.2-5.4 0-3-2.7-5.8-6.5-5.8z" />
    </svg>
  );
}

// ── NavBar ─────────────────────────────────────────────────────────────────

function NavBar({ onLogin }: { onLogin: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/96 backdrop-blur-md shadow-sm border-b border-blue-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-md text-white">
            <PawLogo size={18} />
          </div>
          <span
            className={`font-bold text-xl tracking-tight transition-colors ${scrolled ? "text-blue-900" : "text-white"}`}
            style={HEADING}
          >
            ZooCast
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {[["about", "About"], ["features", "Features"], ["how-it-works", "How It Works"], ["dashboard", "Dashboard"], ["benefits", "Benefits"]].map(
            ([id, label]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`text-sm font-medium transition-colors ${
                  scrolled ? "text-slate-600 hover:text-blue-600" : "text-white/80 hover:text-white"
                }`}
              >
                {label}
              </button>
            )
          )}
        </div>

        <div className="hidden md:block">
          <button
            onClick={onLogin}
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-all shadow-md shadow-blue-300/30 hover:-translate-y-0.5"
          >
            Login
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? "text-slate-700" : "text-white"}`}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-blue-100 px-6 py-4 space-y-3">
          {[["about", "About"], ["features", "Features"], ["how-it-works", "How It Works"], ["dashboard", "Dashboard"], ["benefits", "Benefits"]].map(
            ([id, label]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="block w-full text-left text-sm text-slate-600 font-medium py-2 hover:text-blue-600"
              >
                {label}
              </button>
            )
          )}
          <button
            onClick={onLogin}
            className="w-full mt-2 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold"
          >
            Login
          </button>
        </div>
      )}
    </nav>
  );
}

// ── Hero ───────────────────────────────────────────────────────────────────

function HeroSection({ onLogin }: { onLogin: () => void }) {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#23466d] via-[#3f7bb8] to-[#5da6d9] flex flex-col overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(to right, #3b82f6 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[22%] left-[18%] w-[480px] h-[480px] bg-blue-700/20 rounded-full blur-[100px]" />
        <div className="absolute top-[35%] right-[15%] w-[320px] h-[320px] bg-sky-500/12 rounded-full blur-[80px]" />
        <div className="absolute bottom-[20%] left-[40%] w-[240px] h-[240px] bg-indigo-600/15 rounded-full blur-[70px]" />
      </div>

      {/* Stars */}
      {STARS.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{
            width: s.size + "px",
            height: s.size + "px",
            top: s.top + "%",
            left: s.left + "%",
            opacity: s.opacity,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 pt-28 pb-10 grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/25 text-blue-300 text-sm font-medium mb-8">
              <Radio size={13} />
              <span>Live IoT Environmental Monitoring</span>
            </div>

            <h1 className="text-5xl lg:text-[3.6rem] font-extrabold text-white leading-[1.12] mb-6" style={HEADING}>
              Smart Monitoring
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-400 to-cyan-400">
                for Smart Zoos
              </span>
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-[520px]">
              ZooCast delivers real-time habitat monitoring using IoT sensors and cloud analytics —
              ensuring optimal environmental conditions for every animal zone.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onLogin}
                className="px-7 py-3.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Lock size={16} />
                Login to Dashboard
              </button>
              <button
                onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
                className="px-7 py-3.5 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/18 border border-white/15 transition-all flex items-center gap-2"
              >
                Learn More
                <ArrowRight size={16} />
              </button>
            </div>

          </div>

          {/* Right — floating sensor cards */}
          <div className="hidden lg:grid grid-cols-2 gap-3 max-w-[340px] ml-auto">
            {[
              { label: "Temperature", value: "28.4°C", icon: Thermometer, ring: "border-amber-400/40 bg-amber-500/20", icon_cls: "bg-amber-500/20 text-amber-300" },
              { label: "Humidity", value: "67%", icon: Droplets, ring: "border-blue-400/40 bg-blue-500/20", icon_cls: "bg-blue-500/25 text-blue-300" },
              { label: "Rain", value: "12mm", icon: CloudRain, ring: "border-sky-400/40 bg-sky-500/20", icon_cls: "bg-sky-500/25 text-sky-300" },
              { label: "Gas Level", value: "340 ppm", icon: Activity, ring: "border-violet-500/40 bg-violet-500/20", icon_cls: "bg-violet-500/25 text-violet-300" },
              { label: "Pressure", value: "1013 hPa", icon: Gauge, ring: "border-teal-400/40 bg-teal-500/20", icon_cls: "bg-teal-500/25 text-teal-300" },
            ].map(({ label, value, icon: Icon, ring, icon_cls }) => (
              <div
                key={label}
                className={`p-4 rounded-2xl backdrop-blur-sm border transition-transform hover:-translate-y-1 ${ring}`}
              >
                <div className={`w-9 h-9 rounded-xl ${icon_cls} flex items-center justify-center mb-3`}>
                  <Icon size={17} />
                </div>
                <div className="text-white font-bold text-lg leading-tight">{value}</div>
                <div className="text-slate-300 text-xs mt-0.5">{label}</div>
              </div>
            ))}
            <div className="p-4 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
              <div className="text-center">
                <div className="text-blue-400 text-xs font-semibold">Bird Zone</div>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                  <span className="text-slate-300 text-xs">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-40 left-0 w-full opacity-35">
        <img
          src="/src/app/components/animal.png"
          alt="Zoo Animals"
          className="w-full object-cover"
        />
      </div>
    </section>


  );
}

// ── About ──────────────────────────────────────────────────────────────────

function AboutSection() {
  const cards = [
    { icon: Radio, title: "Real-time Monitoring", desc: "Continuous sensor data collection across all habitat zones, updated every 30 seconds with live cloud synchronization.", color: "bg-blue-50 text-blue-600 border-blue-100" },
    { icon: MapPin, title: "Multi-Zone Coverage", desc: "Dedicated profiles for Bird, Mammal, Reptile, and Aquatic zones — each with species-specific parameter thresholds.", color: "bg-sky-50 text-sky-600 border-sky-100" },
    { icon: Bell, title: "Smart Alerts", desc: "Threshold-based push notifications dispatched to staff the moment habitat readings fall outside safe boundaries.", color: "bg-violet-50 text-violet-600 border-violet-100" },
    { icon: BarChart3, title: "Data Analytics", desc: "Historical trend dashboards and automated reports to track long-term environmental patterns across the facility.", color: "bg-teal-50 text-teal-600 border-teal-100" },
    { icon: Globe, title: "Cloud Integration", desc: "Secure Firebase cloud backend with role-based access — viewable from any staff device on or off campus.", color: "bg-indigo-50 text-indigo-600 border-indigo-100" },
    { icon: Leaf, title: "Animal Welfare First", desc: "Every feature is designed with animal wellbeing as the primary objective, aligned with international zoological standards.", color: "bg-green-50 text-green-600 border-green-100" },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-5 border border-blue-100">
            <Eye size={13} />
            About ZooCast
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-5" style={HEADING}>
            Intelligent Habitat Intelligence
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            A university FYP-born platform built to bridge IoT technology and animal care — giving
            zookeepers real-time, actionable environmental insight.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="p-7 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition-all duration-300 group"
            >
              <div className={`w-12 h-12 rounded-xl border ${color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <Icon size={21} />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-3" style={HEADING}>{title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── System Features ────────────────────────────────────────────────────────

function SystemFeaturesSection() {
  const features = [
    { icon: Thermometer, title: "Temperature Control", desc: "Precision tracking to ±0.1°C across both cold-blooded reptile enclosures and warm mammal habitats.", value: "28.4°C", unit: "Current", grad: "from-amber-400 to-orange-500" },
    { icon: Droplets, title: "Humidity Sensing", desc: "Capacitive humidity sensors maintaining optimal moisture to prevent respiratory and skin conditions.", value: "67%", unit: "Relative", grad: "from-blue-400 to-blue-600" },
    { icon: CloudRain, title: "Rainfall Detection", desc: "Tipping bucket gauges measuring precipitation for outdoor exhibits, drainage, and microclimate control.", value: "12mm", unit: "Last 24 h", grad: "from-sky-400 to-cyan-500" },
    { icon: Gauge, title: "Barometric Pressure", desc: "Atmospheric pressure logging to correlate behavior changes with incoming weather events.", value: "1013 hPa", unit: "Sea level", grad: "from-teal-400 to-emerald-500" },
    { icon: Activity, title: "Gas Level Detection", desc: "Multi-gas sensors detecting CO₂, ammonia, and methane concentrations inside enclosed habitats.", value: "340 ppm", unit: "CO₂ equiv.", grad: "from-violet-400 to-purple-600" },
    { icon: Wind, title: "Air Quality Index", desc: "Composite AQI derived from particulate matter and gas readings, displayed per zone in real time.", value: "Good", unit: "AQI Status", grad: "from-indigo-400 to-blue-600" },
  ];

  return (
    <section id="features" className="py-24 bg-[#f0f6ff]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 text-blue-700 text-sm font-semibold mb-5 border border-blue-200">
            <Cpu size={13} />
            Monitoring Capabilities
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-5" style={HEADING}>
            Six Critical Environmental Parameters
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            ZooCast monitors the parameters that matter most for animal health and habitat quality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, desc, value, unit, grad }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl bg-white border border-slate-100 p-7 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-100 transition-all duration-300 cursor-default"
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${grad} opacity-0 group-hover:opacity-100 transition-opacity`} />
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center mb-5 shadow-sm`}>
                <Icon size={21} className="text-white" />
              </div>
              <div className="flex items-baseline gap-1.5 mb-1">
                <span className="text-2xl font-bold text-slate-900" style={HEADING}>{value}</span>
                <span className="text-xs text-slate-400 font-medium">{unit}</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-3">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── How It Works ───────────────────────────────────────────────────────────

function HowItWorksSection() {
  const steps = [
    { num: "01", icon: Radio, title: "Deploy IoT Sensors", desc: "Weatherproof sensor nodes are installed across habitat zones, measuring temperature, humidity, rain, pressure, and gas levels." },
    { num: "02", icon: Wifi, title: "Real-time Data Collection", desc: "Sensors transmit readings every 30 seconds over WiFi to the ZooCast gateway hub located within the zoo facility." },
    { num: "03", icon: Server, title: "Cloud Synchronization", desc: "Data flows securely to Firebase cloud infrastructure, where it is validated, timestamped, and stored in structured collections." },
    { num: "04", icon: BarChart3, title: "Analytics & Visualization", desc: "The ZooCast dashboard processes incoming data, renders live charts, and computes zone health scores for staff review." },
    { num: "05", icon: Bell, title: "Smart Alerts & Reports", desc: "When readings exceed configured thresholds, the system dispatches instant notifications and generates automated environmental reports." },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-5 border border-blue-100">
            <Layers size={13} />
            System Architecture
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-5" style={HEADING}>
            How ZooCast Works
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Five interconnected layers working together to deliver uninterrupted habitat intelligence.
          </p>
        </div>

        <div className="relative">
          {/* Vertical connector line */}
          <div className="absolute left-[calc(50%-0.5px)] top-8 bottom-8 w-px bg-gradient-to-b from-blue-100 via-blue-400 to-blue-100 hidden lg:block" />

          <div className="space-y-6">
            {steps.map(({ num, icon: Icon, title, desc }, i) => (
              <div
                key={num}
                className={`flex items-center gap-6 lg:gap-10 ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                {/* Card */}
                <div className="flex-1 p-6 rounded-2xl bg-white border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-50 transition-all group">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm shadow-blue-200">
                      <Icon size={19} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base mb-2" style={HEADING}>{title}</h3>
                      <p className="text-slate-500 leading-relaxed text-sm">{desc}</p>
                    </div>
                  </div>
                </div>

                {/* Step bubble */}
                <div className="hidden lg:flex shrink-0 w-14 h-14 rounded-full bg-blue-600 border-4 border-blue-100 items-center justify-center z-10 shadow-lg shadow-blue-200">
                  <span className="text-white font-black text-sm" style={HEADING}>{num}</span>
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden lg:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Dashboard Preview ──────────────────────────────────────────────────────

function DashboardPreviewSection() {
  const [zone, setZone] = useState("Bird Zone");

  const metrics = [
    { label: "Temperature", value: "28.4", unit: "°C",  icon: Thermometer, iconBg: "bg-amber-100",  iconColor: "text-amber-600" },
    { label: "Humidity",    value: "67",    unit: "%",   icon: Droplets,    iconBg: "bg-blue-100",   iconColor: "text-blue-600" },
    { label: "Rain",        value: "12",    unit: "mm",  icon: CloudRain,   iconBg: "bg-sky-100",    iconColor: "text-sky-600" },
    { label: "Pressure",    value: "1013",  unit: "hPa", icon: Gauge,       iconBg: "bg-teal-100",   iconColor: "text-teal-600" },
    { label: "Gas Level",   value: "340",   unit: "ppm", icon: Activity,    iconBg: "bg-violet-100", iconColor: "text-violet-600" },
  ];

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard",             active: true },
    { icon: Clock,           label: "Historical Data",       active: false },
    { icon: Bell,            label: "Alerts & Notifications",active: false },
    { icon: FileText,        label: "Weather Reports",       active: false },
  ];

  return (
    <section id="dashboard" className="py-24 bg-[#f0f6ff]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 text-blue-700 text-sm font-semibold mb-5 border border-blue-200">
            <BarChart3 size={13} />
            Dashboard Preview
          </div>
          <h2 className="text-4xl font-bold text-slate-900 mb-5" style={HEADING}>
            See ZooCast in Action
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            The monitoring dashboard your zoo staff will use — live sensor readings, trend charts, and zone controls.
          </p>
        </div>

        {/* Browser frame */}
        <div className="rounded-2xl overflow-hidden shadow-2xl shadow-blue-200/60 border border-slate-200">
          {/* Chrome bar */}
          <div className="bg-slate-100 border-b border-slate-200 px-4 py-3 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 bg-white rounded-md px-3 py-1 text-xs text-slate-400 font-mono">
              localhost:5173/dashboard
            </div>
          </div>

          {/* Dashboard layout */}
          <div className="flex bg-slate-50" style={{ minHeight: 540 }}>
            {/* Sidebar */}
            <div className="w-52 bg-white border-r border-slate-100 shrink-0 flex flex-col">
              <div className="px-5 py-5 border-b border-slate-100 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                  <PawLogo size={15} />
                </div>
                <span className="font-bold text-slate-800 text-sm" style={HEADING}>ZooCast</span>
              </div>
              <nav className="p-3 space-y-0.5 flex-1">
                {navItems.map(({ icon: Icon, label, active }) => (
                  <div
                    key={label}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                      active ? "bg-blue-50 text-blue-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                    }`}
                  >
                    <Icon size={14} className={active ? "text-blue-600" : ""} />
                    {label}
                  </div>
                ))}
              </nav>
            </div>

            {/* Main panel */}
            <div className="flex-1 p-5 overflow-auto">
              {/* Top bar */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-xs text-slate-500 font-medium">Saturday, May 23, 2026</div>
                  <div className="text-xs text-slate-400">01:25 AM</div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-white rounded-lg px-3 py-1.5 border border-slate-100">
                  <User size={11} />
                  STF006
                </div>
              </div>

              {/* Dashboard header card */}
              <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-4">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1" style={HEADING}>
                      Smart Environment Dashboard
                    </h3>
                    <p className="text-slate-400 text-xs">Real-time environmental monitoring and analytics</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <select
                      value={zone}
                      onChange={(e) => setZone(e.target.value)}
                      className="text-xs border border-slate-200 rounded-lg px-3 py-2 text-slate-600 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {["Bird Zone", "Mammal Zone", "Reptile Zone", "Aquatic Zone"].map((z) => (
                        <option key={z}>{z}</option>
                      ))}
                    </select>
                    <div className="flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
                      Active Device
                    </div>
                  </div>
                </div>
              </div>

              {/* Metric cards */}
              <div className="grid grid-cols-5 gap-3 mb-4">
                {metrics.map(({ label, value, unit, icon: Icon, iconBg, iconColor }) => (
                  <div key={label} className="bg-white rounded-xl border border-slate-100 p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="text-xs text-slate-500 font-medium leading-tight">{label}</div>
                      <div className={`w-8 h-8 rounded-lg ${iconBg} flex items-center justify-center shrink-0`}>
                        <Icon size={15} className={iconColor} />
                      </div>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-bold text-slate-800" style={HEADING}>{value}</span>
                      <span className="text-xs text-slate-400">{unit}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Environmental Trend Analysis */}
              <div className="bg-white rounded-2xl border border-slate-100 p-5">
                <div className="mb-4">
                  <h4 className="font-bold text-slate-900 text-sm mb-0.5" style={HEADING}>
                    Environmental Trend Analysis
                  </h4>
                  <p className="text-slate-400 text-xs">Real-time sensor trends from historical data</p>
                </div>
                <ResponsiveContainer width="100%" height={190}>
                  <AreaChart data={TREND_DATA} margin={{ top: 4, right: 8, bottom: 0, left: -18 }}>
                    <defs>
                      <linearGradient id="gTemp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.18} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gHum" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.18} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gGas" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.18} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="time" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 11, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
                    />
                    <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 11 }} />
                    <Area type="monotone" dataKey="Temperature" stroke="#f59e0b" fill="url(#gTemp)" strokeWidth={2} dot={false} />
                    <Area type="monotone" dataKey="Humidity"    stroke="#3b82f6" fill="url(#gHum)"  strokeWidth={2} dot={false} />
                    <Area type="monotone" dataKey="GasLevel"    stroke="#8b5cf6" fill="url(#gGas)"  strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Benefits ───────────────────────────────────────────────────────────────

function BenefitsSection() {
  const benefits = [
    { icon: Clock,       title: "24/7 Automated Monitoring",   desc: "ZooCast never sleeps. Continuous sensor polling ensures habitat conditions are always tracked, even overnight." },
    { icon: UserCheck,   title: "Reduced Manual Inspections",  desc: "Remote visibility into all zones means keepers spend more time with animals and less time checking instruments." },
    { icon: AlertTriangle, title: "Early Warning System",      desc: "Threshold-based alerts catch dangerous environmental shifts before they escalate into critical welfare incidents." },
    { icon: ShieldCheck, title: "Regulatory Compliance",       desc: "Automated logs provide verifiable records for zoo accreditation audits and wildlife authority inspections." },
    { icon: TrendingUp,  title: "Data-Driven Decisions",       desc: "Trend dashboards give management analytical tools to optimize habitats and justify infrastructure upgrades." },
  ];

  return (
    <section id="benefits" className="py-24 bg-[#060e1c]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-5">
            <Check size={13} />
            Key Advantages
          </div>
          <h2 className="text-4xl font-bold text-white mb-5" style={HEADING}>
            Why Zoos Choose ZooCast
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Beyond monitoring — ZooCast transforms how zoological institutions manage and protect their animal habitats.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
          {benefits.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="p-6 rounded-2xl bg-white/5 border border-white/8 hover:bg-white/8 hover:border-blue-500/35 transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-sm">
                <Icon size={19} className="text-white" />
              </div>
              <div className="text-blue-500 text-xs font-mono font-semibold mb-3 opacity-60">0{i + 1}</div>
              <h3 className="font-bold text-white text-sm mb-3 leading-snug" style={HEADING}>{title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────

function FooterSection() {
  return (
    <footer className="bg-[#03070f] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-700 flex items-center justify-center text-white">
              <PawLogo size={14} />
            </div>
            <span className="font-bold text-white" style={HEADING}>ZooCast</span>
          </div>
          <p className="text-slate-500 text-sm text-center leading-relaxed">
            Smart Environmental Monitoring System <br />
          </p>
          <p className="text-slate-700 text-sm">© 2026 ZooCast</p>
        </div>
      </div>
    </footer>
  );
}



// ── App ────────────────────────────────────────────────────────────────────

export  function Landing() {
  
  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
      <NavBar onLogin={() => window.location.href = "/login"} />
      <HeroSection onLogin={() => window.location.href = "/login"} />
      <AboutSection />
      <SystemFeaturesSection />
      <HowItWorksSection />
      <DashboardPreviewSection />
      <BenefitsSection />
      <FooterSection />
    </div>
  );
}
