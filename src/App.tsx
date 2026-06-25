import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Music,
  Video,
  Mic,
  Headphones,
  Disc3,
  Download,
  Star,
  Check,
  Mail,
  Phone,
  MessageCircle,
  ChevronUp,
  Play,
  Clock,
  Zap,
  Shield,
  Users,
  ArrowRight,
  ShoppingCart,
  ChevronDown,
  Plus,
  Smartphone,
  CreditCard,
} from "lucide-react";
import { CartProvider, useCart, CURRENCIES } from "./context/CartContext";
import CartSidebar from "./components/CartSidebar";

const BG_IMAGE =
  "http://bandbarracks.com/wp-content/uploads/2022/01/gVO3ZkCf1aTjRFwruIpjoeSvAE5ZFHW41640181849.jpg";

const WHATSAPP = "+254732784153";
const EMAIL = "victech70@gmail.com";
const BRAND = "TUFF VYBZ DJ POOL";
const DJ_NAME = "DJ TUFF REAL";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Updates", href: "#updates" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: Music,
    title: "Remixes",
    desc: "Exclusive remixes from top producers worldwide. Dancehall, Afrobeats, Reggae, Hip-Hop & more.",
  },
  {
    icon: Disc3,
    title: "Extendeds",
    desc: "Extended versions of hot tracks with intro & outro sections for seamless mixing.",
  },
  {
    icon: Mic,
    title: "DJ Drops",
    desc: "Custom DJ drops, intros, and shoutouts to elevate your sets and brand.",
  },
  {
    icon: Headphones,
    title: "Sound Effects",
    desc: "Premium sound effects, sirens, airhorns, and transitions for professional DJing.",
  },
  {
    icon: Video,
    title: "Video Content",
    desc: "Music videos, lyric videos & visual content for VJs and video DJs.",
  },
  {
    icon: Download,
    title: "DJ Software",
    desc: "Professional DJ software tools and resources to enhance your performance.",
  },
];

const LATEST_TRACKS = [
  { title: "Wakuu Music & Boutross - Mad Ting", duration: "04:19", category: "Audio" },
  { title: "Conkarah & Loud Music - Like Magic", duration: "01:58", category: "Lyric Video" },
  { title: "NSG & Bien - 4L", duration: "03:37", category: "Audio" },
  { title: "Samba Peuzzi, Khaligraph & Jones - WAW", duration: "03:23", category: "Audio" },
  { title: "Xowié & Stonebwoy - No One", duration: "03:15", category: "Single" },
  { title: "Odi Wa Muranga & Marck Don - Living Free", duration: "02:38", category: "Audio" },
  { title: "Konshens & Crawba Genius - Bad Dreams", duration: "02:58", category: "Audio" },
  { title: "Wakuu Music & Scar Mkadinali - Itisha", duration: "04:31", category: "Audio" },
  { title: "Savara - Farova Forever", duration: "03:05", category: "Audio" },
  { title: "Bruno Mars - I Just Might", duration: "03:32", category: "Single" },
  { title: "Ayra Starr, Davido & French Montana - Le Show", duration: "03:36", category: "Audio" },
  { title: "Harmonize & Mbosso - Leo", duration: "03:45", category: "Single" },
  { title: "Vybz Kartel - 2026", duration: "02:21", category: "Audio" },
  { title: "Aidonia - Suh It Guh", duration: "02:19", category: "Single" },
  { title: "Willy Paul - Party This Year", duration: "03:09", category: "Single" },
  { title: "King Kaka - Tiga Wana", duration: "03:40", category: "Audio" },
  { title: "Rema, Ramadan & Patoranking - Players", duration: "03:39", category: "Audio" },
  { title: "Alkaline - No Emotions", duration: "02:58", category: "Single" },
  { title: "Jay Melody - Jirani", duration: "03:02", category: "Single" },
  { title: "Intence & Tarrus Riley - Poverty", duration: "02:30", category: "Audio" },
];

const PLANS = [
  {
    name: "Basic",
    price: 1500,
    period: "month",
    features: [
      "Access to Audio Pool",
      "Remixes & Extendeds",
      "Sound Effects Pack",
      "Weekly Updates",
      "Email Support",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: 3000,
    period: "month",
    features: [
      "Everything in Basic",
      "Video Pool Access",
      "DJ Drops Collection",
      "Daily Updates",
      "Priority Support",
      "Software Tools",
    ],
    popular: true,
  },
  {
    name: "VIP",
    price: 5000,
    period: "month",
    features: [
      "Everything in Pro",
      "Custom DJ Drops",
      "Early Access Content",
      "WhatsApp Direct Support",
      "Exclusive Content",
      "Unlimited Downloads",
    ],
    popular: false,
  },
];

function CurrencySelector() {
  const { currency, setCurrency } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-yellow-500/30 transition-all text-sm"
      >
        <span className="text-base leading-none">{currency.flag}</span>
        <span className="text-gray-300 font-medium hidden sm:inline">{currency.code}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-52 bg-gray-900 border border-white/10 rounded-xl shadow-xl z-50 overflow-hidden">
            {CURRENCIES.map((c) => (
              <button
                key={c.code}
                onClick={() => {
                  setCurrency(c);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/5 transition-colors ${
                  currency.code === c.code
                    ? "bg-yellow-500/10 text-yellow-400"
                    : "text-gray-300"
                }`}
              >
                <span className="text-lg leading-none">{c.flag}</span>
                <div className="flex-1 text-left">
                  <div className="font-medium">{c.code}</div>
                  <div className="text-xs text-gray-500">{c.label}</div>
                </div>
                <span className="text-gray-500">{c.symbol}</span>
                {currency.code === c.code && (
                  <Check className="w-4 h-4 text-yellow-400" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { setCartOpen, itemCount } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/95 backdrop-blur-md shadow-lg shadow-yellow-500/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button
            onClick={() => handleClick("#home")}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-yellow-500/30 group-hover:shadow-yellow-500/50 transition-shadow">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm sm:text-base font-black text-yellow-400 tracking-wider">
                TUFF VYBZ
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-gray-400 tracking-widest">
                DJ POOL
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => handleClick(l.href)}
                className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-yellow-400 transition-colors rounded-lg hover:bg-white/5"
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Right side: Currency + Cart + Join */}
          <div className="flex items-center gap-2 sm:gap-3">
            <CurrencySelector />

            {/* Cart button */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 rounded-lg bg-white/5 border border-white/10 hover:border-yellow-500/30 transition-all group"
            >
              <ShoppingCart className="w-5 h-5 text-gray-400 group-hover:text-yellow-400 transition-colors" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-yellow-400 text-black text-[10px] font-bold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Join Now - desktop */}
            <a
              href={`https://wa.me/${WHATSAPP.replace("+", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex ml-1 px-5 py-2.5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold text-sm rounded-lg hover:from-yellow-300 hover:to-yellow-400 transition-all shadow-lg shadow-yellow-500/25 hover:shadow-yellow-500/40"
            >
              Join Now
            </a>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 text-gray-400 hover:text-yellow-400"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-black/98 backdrop-blur-lg border-t border-white/10">
          <div className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => handleClick(l.href)}
                className="block w-full text-left px-4 py-3 text-gray-300 hover:text-yellow-400 hover:bg-white/5 rounded-lg font-medium"
              >
                {l.label}
              </button>
            ))}
            <a
              href={`https://wa.me/${WHATSAPP.replace("+", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-3 text-center px-5 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold rounded-lg"
            >
              Join Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/4 w-[600px] h-[600px] rounded-full bg-yellow-500/5 blur-3xl animate-pulse" />
        <div className="absolute -bottom-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-yellow-500/5 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-6 sm:mb-8">
          <Zap className="w-4 h-4 text-yellow-400" />
          <span className="text-yellow-400 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            #1 DJ Pool in East Africa
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-4 sm:mb-6">
          <span className="block">TUFF VYBZ</span>
          <span className="block bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
            DJ POOL
          </span>
        </h1>

        <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-2xl mx-auto mb-4">
          Remixes • Extendeds • DJ Drops • Sound Effects • Videos
        </p>

        <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto mb-8 sm:mb-10">
          Curated by <span className="text-yellow-400 font-semibold">{DJ_NAME}</span> — Your ultimate source for
          premium DJ content. Updated daily with the hottest tracks from
          Dancehall, Afrobeats, Reggae, Hip-Hop & more.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={`https://wa.me/${WHATSAPP.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold text-lg rounded-xl hover:from-yellow-300 hover:to-yellow-400 transition-all shadow-xl shadow-yellow-500/25 hover:shadow-yellow-500/40 flex items-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            Join on WhatsApp
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <button
            onClick={() =>
              document
                .querySelector("#pricing")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-4 border-2 border-yellow-400/30 text-yellow-400 font-bold text-lg rounded-xl hover:bg-yellow-400/10 transition-all flex items-center gap-2"
          >
            View Plans
          </button>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto">
          {[
            { num: "10K+", label: "Tracks" },
            { num: "5K+", label: "Videos" },
            { num: "500+", label: "DJs" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-yellow-400">
                {s.num}
              </div>
              <div className="text-xs sm:text-sm text-gray-500 font-medium">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-yellow-400/30 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 bg-yellow-400 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-500/5 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-6">
              <Star className="w-3.5 h-3.5 text-yellow-400" />
              <span className="text-yellow-400 text-xs font-semibold tracking-wide uppercase">
                About Us
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-6">
              The Ultimate{" "}
              <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
                DJ Pool
              </span>{" "}
              Experience
            </h2>

            <div className="space-y-4 text-gray-400 text-base sm:text-lg leading-relaxed">
              <p>
                <span className="text-white font-semibold">{BRAND}</span> is
                East Africa's premier DJ content pool, curated by the legendary{" "}
                <span className="text-yellow-400 font-semibold">{DJ_NAME}</span>.
                We provide DJs with the hottest remixes, extended versions, DJ drops,
                sound effects, and video content — all updated daily.
              </p>
              <p>
                Whether you're rocking clubs, parties, radio, or events, we've got
                you covered with content across Dancehall, Afrobeats, Reggae,
                Hip-Hop, Bongo, Gengetone, and more genres.
              </p>
              <p>
                Join hundreds of DJs across Kenya and beyond who trust {BRAND} for
                their music and video needs. Our content is always fresh, always
                exclusive, and always ready to make your sets stand out.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: Shield, text: "Quality Content" },
                { icon: Zap, text: "Daily Updates" },
                { icon: Users, text: "500+ DJs" },
                { icon: Headphones, text: "24/7 Support" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5"
                >
                  <item.icon className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-300">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-yellow-500/10">
              <img
                src={BG_IMAGE}
                alt="DJ TUFF REAL"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="text-yellow-400 font-bold text-lg sm:text-xl mb-1">
                  {DJ_NAME}
                </div>
                <div className="text-gray-400 text-sm sm:text-base">
                  Founder & Head Curator
                </div>
              </div>
            </div>
            <div className="absolute -inset-3 rounded-2xl border border-yellow-500/20 -z-10" />
            <div className="absolute -inset-6 rounded-2xl border border-yellow-500/10 -z-20" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-6">
            <Disc3 className="w-3.5 h-3.5 text-yellow-400" />
            <span className="text-yellow-400 text-xs font-semibold tracking-wide uppercase">
              What We Offer
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
            Everything a{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
              DJ Needs
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From exclusive remixes to professional DJ drops, we've got all the
            content you need to elevate your sets.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group relative p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-white/5 to-white/[0.02] border border-white/10 hover:border-yellow-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/5"
            >
              <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center mb-5 group-hover:bg-yellow-500/20 transition-colors">
                <s.icon className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
              <p className="text-gray-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LatestUpdates() {
  const { addItem } = useCart();
  const [visibleCount, setVisibleCount] = useState(8);
  const [filter, setFilter] = useState<string>("All");
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const categories = ["All", "Audio", "Single", "Lyric Video"];
  const filtered =
    filter === "All"
      ? LATEST_TRACKS
      : LATEST_TRACKS.filter((t) => t.category === filter);
  const visible = filtered.slice(0, visibleCount);

  const handleAddTrack = (t: (typeof LATEST_TRACKS)[0]) => {
    const id = `track-${t.title.replace(/\s+/g, "-").toLowerCase()}`;
    addItem({
      id,
      title: t.title,
      price: 100, // KES 100 per track
      type: "track",
      duration: t.duration,
      category: t.category,
    });
    setAddedIds((prev) => new Set(prev).add(id));
  };

  return (
    <section id="updates" className="relative py-20 sm:py-28 bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-yellow-500/5 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-6">
            <Play className="w-3.5 h-3.5 text-yellow-400" />
            <span className="text-yellow-400 text-xs font-semibold tracking-wide uppercase">
              Latest Updates
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
            Fresh{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
              Content
            </span>{" "}
            Daily
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            New tracks added every day. Here's what's hot right now in the pool.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => {
                setFilter(c);
                setVisibleCount(8);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === c
                  ? "bg-yellow-500 text-black"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
          {visible.map((t, i) => {
            const id = `track-${t.title.replace(/\s+/g, "-").toLowerCase()}`;
            const added = addedIds.has(id);
            return (
              <div
                key={i}
                className="group flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-white/5 border border-white/5 hover:border-yellow-500/20 hover:bg-white/[0.08] transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-500/20 transition-colors">
                  <Play className="w-4 h-4 text-yellow-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm sm:text-base font-medium text-white truncate">
                    {t.title}
                  </p>
                  <span className="text-xs text-gray-500">{t.category}</span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="hidden sm:flex items-center gap-1.5 text-gray-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="text-xs font-medium">{t.duration}</span>
                  </div>
                  <button
                    onClick={() => handleAddTrack(t)}
                    disabled={added}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
                      added
                        ? "bg-green-500/10 text-green-400 border border-green-500/20"
                        : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 hover:bg-yellow-500/20"
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-3 h-3" />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus className="w-3 h-3" />
                        Add
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {visibleCount < filtered.length && (
          <div className="text-center mt-8">
            <button
              onClick={() => setVisibleCount((c) => c + 8)}
              className="px-6 py-3 border border-yellow-400/30 text-yellow-400 font-semibold rounded-xl hover:bg-yellow-400/10 transition-all"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Pricing() {
  const cart = useCart();

  return (
    <section id="pricing" className="relative py-20 sm:py-28 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-6">
            <Star className="w-3.5 h-3.5 text-yellow-400" />
            <span className="text-yellow-400 text-xs font-semibold tracking-wide uppercase">
              Pricing
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
              Plan
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Affordable plans for every DJ. Currency auto-converts based on your selection.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {PLANS.map((p) => {
            const planId = `plan-${p.name.toLowerCase()}`;
            const inCart = cart.items.some((i) => i.id === planId);

            return (
              <div
                key={p.name}
                className={`relative rounded-2xl p-6 sm:p-8 transition-all ${
                  p.popular
                    ? "bg-gradient-to-b from-yellow-500/20 to-yellow-500/5 border-2 border-yellow-500/40 shadow-xl shadow-yellow-500/10 scale-[1.02]"
                    : "bg-white/5 border border-white/10 hover:border-yellow-500/20"
                }`}
              >
                {p.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-400 text-black text-xs font-bold rounded-full">
                    MOST POPULAR
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-white mb-2">{p.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-black text-white">
                      {cart.formatPrice(p.price)}
                    </span>
                    <span className="text-sm text-gray-400">/{p.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                          p.popular ? "bg-yellow-400" : "bg-white/10"
                        }`}
                      >
                        <Check
                          className={`w-3 h-3 ${
                            p.popular ? "text-black" : "text-yellow-400"
                          }`}
                        />
                      </div>
                      <span className="text-sm text-gray-300">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2">
                  <button
                    onClick={() => {
                      cart.addItem({
                        id: planId,
                        title: `${p.name} Plan`,
                        price: p.price,
                        type: "plan",
                      });
                    }}
                    disabled={inCart}
                    className={`w-full py-3.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                      inCart
                        ? "bg-green-500/10 text-green-400 border border-green-500/20"
                        : p.popular
                        ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-black hover:from-yellow-300 hover:to-yellow-400 shadow-lg shadow-yellow-500/25"
                        : "bg-white/10 text-white hover:bg-white/20 border border-white/10"
                    }`}
                  >
                    {inCart ? (
                      <>
                        <Check className="w-5 h-5" />
                        Added to Cart
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-5 h-5" />
                        Add to Cart
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/${WHATSAPP.replace("+", "")}?text=Hi%20${encodeURIComponent(
                      DJ_NAME
                    )}%2C%20I'm%20interested%20in%20the%20${encodeURIComponent(
                      p.name
                    )}%20plan%20for%20${encodeURIComponent(BRAND)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center py-2.5 text-gray-500 hover:text-yellow-400 text-sm font-medium transition-colors"
                  >
                    Or message us on WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-500/5 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-6">
            <Phone className="w-3.5 h-3.5 text-yellow-400" />
            <span className="text-yellow-400 text-xs font-semibold tracking-wide uppercase">
              Contact Us
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
            Get In{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to join? Have questions? Reach out to us and we'll get back to
            you ASAP.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <a
            href={`https://wa.me/${WHATSAPP.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-green-500/30 transition-all text-center hover:shadow-lg hover:shadow-green-500/5"
          >
            <div className="w-14 h-14 rounded-xl bg-green-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500/20 transition-colors">
              <MessageCircle className="w-7 h-7 text-green-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">WhatsApp</h3>
            <p className="text-gray-400 text-sm mb-3">Chat with us directly</p>
            <p className="text-green-400 font-semibold text-sm">{WHATSAPP}</p>
          </a>

          <a
            href={`mailto:${EMAIL}`}
            className="group p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-yellow-500/30 transition-all text-center hover:shadow-lg hover:shadow-yellow-500/5"
          >
            <div className="w-14 h-14 rounded-xl bg-yellow-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-500/20 transition-colors">
              <Mail className="w-7 h-7 text-yellow-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Email</h3>
            <p className="text-gray-400 text-sm mb-3">Send us an email</p>
            <p className="text-yellow-400 font-semibold text-sm break-all">
              {EMAIL}
            </p>
          </a>

          <a
            href={`tel:${WHATSAPP}`}
            className="group p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all text-center hover:shadow-lg hover:shadow-blue-500/5 sm:col-span-2 lg:col-span-1"
          >
            <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/20 transition-colors">
              <Phone className="w-7 h-7 text-blue-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Call</h3>
            <p className="text-gray-400 text-sm mb-3">Give us a call</p>
            <p className="text-blue-400 font-semibold text-sm">{WHATSAPP}</p>
          </a>
        </div>

        <div className="mt-12 sm:mt-16 text-center">
          <div className="inline-block p-8 sm:p-10 rounded-2xl bg-gradient-to-b from-yellow-500/10 to-transparent border border-yellow-500/20">
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
              Ready to Join the Pool?
            </h3>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
              Hit us up on WhatsApp and start getting premium DJ content
              delivered daily.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP.replace("+", "")}?text=Hi%20${encodeURIComponent(
                DJ_NAME
              )}%2C%20I%20want%20to%20join%20${encodeURIComponent(BRAND)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold text-lg rounded-xl hover:from-yellow-300 hover:to-yellow-400 transition-all shadow-xl shadow-yellow-500/25"
            >
              <MessageCircle className="w-5 h-5" />
              Message Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-black" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-black text-yellow-400 tracking-wider">
                  TUFF VYBZ
                </span>
                <span className="text-[10px] font-semibold text-gray-500 tracking-widest">
                  DJ POOL
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              East Africa's premier DJ pool. Premium content curated by{" "}
              {DJ_NAME}. Updated daily.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wide uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() =>
                      document
                        .querySelector(l.href)
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-sm text-gray-500 hover:text-yellow-400 transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wide uppercase">
              Services
            </h4>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <span className="text-sm text-gray-500">{s.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wide uppercase">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  {WHATSAPP}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-2 text-sm text-gray-500 hover:text-yellow-400 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${WHATSAPP}`}
                  className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-400 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {WHATSAPP}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600 text-center sm:text-left">
            © {new Date().getFullYear()} {BRAND}. All rights reserved. Curated
            by {DJ_NAME}.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <span className="flex items-center gap-1">
              <Smartphone className="w-3 h-3" /> M-PESA
            </span>
            <span className="flex items-center gap-1">
              <CreditCard className="w-3 h-3" /> PayPal
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-yellow-400 text-black shadow-lg shadow-yellow-500/25 flex items-center justify-center hover:bg-yellow-300 transition-all"
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  );
}

export default function App() {
  return (
    <CartProvider>
      <div className="bg-black text-white antialiased">
        <Navbar />
        <Hero />
        <About />
        <Services />
        <LatestUpdates />
        <Pricing />
        <Contact />
        <Footer />
        <CartSidebar />
        <ScrollToTop />
      </div>
    </CartProvider>
  );
}
