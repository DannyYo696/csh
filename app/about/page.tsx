"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Eye, Heart, Award, Users, TrendingUp, Globe2, Menu, X } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"

const boardOfDirectors = [
  {
    name: "Opeyemi Oduwole",
    role: "Chairman, Board of Directors",
    slug: "opeyemi-oduwole",
    image:
      "https://raw.githubusercontent.com/DannyYo696/csassets/f71453ad9e172b7bb285c1be3fc90a6db8189e44/Sam%20Oduwole.jpg",
  },
  {
    name: "John Alamu",
    role: "Founder/Group Managing Director",
    slug: "john-alamu",
    image: "https://raw.githubusercontent.com/DannyYo696/svillage/023def9fa22b375f618cce8cd13353de6a365c3d/alamu.webp",
  },
  {
    name: "Yemisi Shittu",
    role: "Executive Director, Corporate Services",
    slug: "yemisi-shittu",
    image: "https://raw.githubusercontent.com/DannyYo696/svillage/6beeaaece6af97f06b2d13e9a94c494a6567056e/shittu.webp",
  },
  {
    name: "Tolu Olatunji",
    role: "Group Company Secretary & Legal Adviser",
    slug: "tolu-olatunji",
    image:
      "https://raw.githubusercontent.com/DannyYo696/csassets/3a29b56eab67c7ba4b90dcadd1d7581ec543fdd5/image%20(3).jpeg",
  },
  {
    name: "Nath Ude",
    role: "GCEO, CapitalSage Technology",
    slug: "nath-ude",
    image:
      "https://raw.githubusercontent.com/DannyYo696/csassets/f71453ad9e172b7bb285c1be3fc90a6db8189e44/Nath.jpg",
  },
  {
    name: "Tarun Chawla",
    role: "Group Executive Director, Johnvents Group",
    slug: "tarun-chawla",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/2e5571d342cebc29181e42f27071dfb71ee1b1d7/IMG_7475.jpeg",
  },
  {
    name: "Dr Akingbola",
    role: "Chief Medical Director, Best Western Hospital",
    slug: "dr-akingbola",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/d3598a019fedcbb3e55bce46a1b75e3d864cf378/IMG_7479.jpeg",
  },
]

const businessMDs = [
  {
    name: "Bankole Sunday",
    role: "Managing Director, Ile Oluji",
    slug: "bankole-sunday",
    image:
      "https://picsum.photos/seed/tolulope/600/800",
  },
  {
    name: "Dr Tomi",
    role: "Managing Director, Johnvents Foods",
    slug: "dr-tomi",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/b680eb688ef05a88314333be39d4922df90b67d0/DSC06750.jpeg",
  },
  {
    name: "Caroline Omotosho",
    role: "Managing Director, Johnvents Industries",
    slug: "caroline-omotosho",
    image: "https://picsum.photos/seed/tolulope/600/800",
  },
  {
    name: "Lokesh",
    role: "Managing Director, Noble Eagle",
    slug: "lokesh",
    image:
      "https://picsum.photos/seed/tolulope/600/800",
  },
  {
    name: "Ibukun Eko",
    role: "Managing Director, Johnvents Canada",
    slug: "ibukun-eko",
    image: "https://picsum.photos/seed/tolulope/600/800",
  },
  {
    name: "Lawrence Afolabi",
    role: "Managing Director, Haven Hauling",
    slug: "lawrence-afolabi",
    image: "https://picsum.photos/seed/tolulope/600/800",
  },
  {
    name: "Yusuf Adeojo",
    role: "Managing Director, Kolomoni MFB",
    slug: "yusuf-adeojo",
    image:
      "https://picsum.photos/seed/tolulope/600/800",
  },
  {
    name: "MacDonald Okoh",
    role: "Managing Director, Kolomoni MFI",
    slug: "macdonald-okoh",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/8698cd002782950e0ba4640e911186a076f66397/okoh.webp",
  },
  {
    name: "Mark Duru",
    role: "Managing Director, Ercas Integrated Solutions",
    slug: "mark-duru",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/7e0e35bfa5565c0ed7ac600ef63c493c0b0670bb/Mark%20Duru.jpg",
  },
  {
    name: "Yvonne Akintomide",
    role: "Managing Director, Regius Asset Management",
    slug: "yvonne-akintomide",
    image:
      "https://raw.githubusercontent.com/DannyYo696/csassets/aed7162565af9db5375e524670696077ab317f34/yvonne.jpg",
  },
  {
    name: "Simisola Ojumu",
    role: "Managing Director, Regius Capital",
    slug: "simisola-ojumu",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/4f29e88830efe60fcc825b14b47c89c826e25c02/Simisola%20Ojumu.jpg",
  },
  {
    name: "Martins Bamgbose",
    role: "Head of Business, Credit Assist",
    slug: "martins-bamgbose",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/861d01a0b6204b09e6a514f80c3dafb988820b48/Martins%20Bamgbose.jpg",
  },
  {
    name: "Ada Boniface",
    role: "Managing Director, AfrikMoney",
    slug: "ada-boniface",
    image: "https://picsum.photos/seed/tolulope/600/800",
  },
  {
    name: "David Novak",
    role: "Managing Director, Sagebrush Wealth",
    slug: "david-novak",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/f92a85ef63c06d00fea3de808c19c8fc715e13f1/shared-image-(2).jpg.jpg",
  },
]

const managementTeam = [
  {
    name: "Sreeram Parameswaram",
    role: "Executive Director Finance, Capital Sage Holdings",
    slug: "sreeram-parameswaram",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/d3921e334ef65048601177ad1ff14149f831675a/PIX03378-copy.jpg.jpg",
  },
  {
    name: "Uwa Tessy",
    role: "Group Chief Human Resource, Capital Sage Holdings",
    slug: "uwa-tessy",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/b6738a3a7db7f09f25d95b6c08e4c46f0049d314/IMG_7160%20copy.jpeg",
  },
  {
    name: "Blaise Oluwole",
    role: "Group Head, Business Risk and Internal Control",
    slug: "blaise-oluwole",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/0acd4f6ed6a91614ae77beec59518834bf30986a/IMG_7151%20copy.jpeg",
  },
  {
    name: "Dr Moyosore Odeniyi",
    role: "Group Head Internal Audit",
    slug: "moyosore-odeniyi",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/f71453ad9e172b7bb285c1be3fc90a6db8189e44/moyosore.jpg",
    // ── ZOOM FIX: scale up and anchor to top of frame so the face fills the card
    imagePosition: "center 20%",
    imageScale: "scale-125",
  },
  {
    name: "Samuel Olaifa",
    role: "Group Head, Treasury",
    slug: "sam-olaifa",
    image:
      "https://raw.githubusercontent.com/DannyYo696/csassets/2b7fc7d19d385dbf57f5142a11ade566e2ba29c5/samuel%20olaifa.jpeg",
    // ── ZOOM FIX: scale up and anchor slightly higher so the face fills the card
    imagePosition: "center 15%",
    imageScale: "scale-125",
  },
  {
    name: "Ilabeshi Gabriel",
    role: "Group Head, Marketing & Communications",
    slug: "ilabeshi-gabriel",
    image:
      "https://raw.githubusercontent.com/DannyYo696/csassets/fb6126005079d398b1392bbd83aa15b9cd6b016c/beshi.webp",
  },
  {
    name: "Daniel Ale",
    role: "Chief Technology Officer",
    slug: "daniel-ale",
    image: "https://raw.githubusercontent.com/DannyYo696/csassets/a6c0dd2bee15c6a0aec45ac263bcc03aa948d1d3/Daniel%20Ale.jpg",
  },
]

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We pursue the highest standards in everything we do, from product quality to customer service.",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "We operate with honesty, transparency, and ethical practices in all our business dealings.",
    color: "bg-red-500/10 text-red-600",
  },
  {
    icon: Users,
    title: "People First",
    description: "We prioritize the well-being and development of our employees, customers, and communities.",
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    icon: TrendingUp,
    title: "Innovation",
    description: "We embrace change and continuously seek new ways to create value and drive progress.",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: Globe2,
    title: "Sustainability",
    description:
      "We build businesses that create lasting positive impact for people, communities, and the environment.",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: Award,
    title: "Accountability",
    description: "We take responsibility for our actions and deliver on our commitments to all stakeholders.",
    color: "bg-indigo-500/10 text-indigo-600",
  },
]

const milestones = [
  { year: "2015", title: "Foundation", description: "CapitalSage Holdings established with a vision for African prosperity" },
  { year: "2017", title: "Fintech Launch", description: "Launched financial technology division to drive digital inclusion" },
  { year: "2019", title: "Agribusiness Expansion", description: "Johnvents Industries enters cocoa processing and export" },
  { year: "2021", title: "$40M Export Deal", description: "Secured landmark cocoa export partnership with AFREXIM Bank" },
  { year: "2023", title: "Healthcare Division", description: "Expanded into healthcare with diagnostic centers across Nigeria" },
  { year: "2024", title: "150K Farmers", description: "Empowered over 150,000 farmers through agricultural programs" },
]

const subsidiaries = [
  {
    name: "Financial Services & Technology",
    description: "Democratizing access to financial services across Africa through innovative digital solutions",
    image: "/modern-fintech-mobile-banking-africa-digital-finan.jpg",
    color: "from-blue-600/90 to-blue-800/90",
    stats: { value: "500K+", label: "Active Users" },
  },
  {
    name: "Agribusiness & FMCG",
    description: "Leading cocoa processing and food manufacturing, empowering farmers and delivering quality products",
    image: "/african-cocoa-farmers-harvest-sustainable-agricult.jpg",
    color: "from-amber-600/90 to-orange-700/90",
    stats: { value: "$40M", label: "Export Value" },
  },
  {
    name: "Healthcare",
    description: "Providing world-class diagnostic and healthcare services to communities across Nigeria",
    image: "/modern-healthcare-facility-africa-medical-professi.jpg",
    color: "from-emerald-600/90 to-teal-700/90",
    stats: { value: "50K+", label: "Patients Served" },
  },
]

// ─── Leader Card ──────────────────────────────────────────────────────────────
function LeaderCard({
  leader,
  index,
}: {
  leader: {
    name: string
    role: string
    slug: string
    image: string
    imagePosition?: string  // e.g. "center 20%"
    imageScale?: string     // e.g. "scale-125"
  }
  index: number
}) {
  return (
    <div className="group animate-fadeIn" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="relative overflow-hidden rounded-xl sm:rounded-2xl mb-3 sm:mb-4">
        <img
          src={leader.image || "/placeholder.svg"}
          alt={leader.name}
          className={`w-full h-80 sm:h-96 md:h-[420px] object-cover transition-transform duration-700 group-hover:scale-110 ${
            leader.imageScale ?? ""
          }`}
          style={{
            objectPosition: leader.imagePosition ?? "top center",
          }}
        />

        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* View Profile button — slides up on hover */}
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center pb-5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <Link
            href={`/leadership/${leader.slug}`}
            className="inline-flex items-center gap-2 bg-white text-[#0e172e] px-5 py-2 rounded-full text-sm font-semibold shadow-lg hover:bg-primary hover:text-white transition-colors"
          >
            View Profile
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">{leader.name}</h3>
      <p className="text-xs sm:text-sm text-primary font-medium mb-2">{leader.role}</p>

      {/* Always-visible secondary link */}
      <Link
        href={`/leadership/${leader.slug}`}
        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors font-medium"
      >
        View Profile <ArrowRight className="h-3 w-3" />
      </Link>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function AboutPage() {
  const [hoveredValue, setHoveredValue] = useState<number | null>(null)
  const [currentSubsidiary, setCurrentSubsidiary] = useState(0)
  const [activeTab, setActiveTab] = useState<"board" | "mds" | "management">("board")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSubsidiary((prev) => (prev + 1) % subsidiaries.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const getCurrentLeaders = () => {
    switch (activeTab) {
      case "board": return boardOfDirectors
      case "mds": return businessMDs
      case "management": return managementTeam
      default: return boardOfDirectors
    }
  }

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] sm:h-[500px] md:h-[600px] overflow-hidden">
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-[#0e172e] shadow-lg" : "bg-transparent"}`}>
          <div className={`absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-transparent pointer-events-none transition-opacity duration-300 ${isScrolled ? "opacity-0" : "opacity-100"}`} />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center z-50">
                <Image src="https://raw.githubusercontent.com/DannyYo696/svillage/3d0531e8db8f29c620e6ac147eaa837a041dc85d/cs-logo.webp" alt="CapitalSage Logo" width={60} height={60} className="object-contain sm:w-[70px] sm:h-[70px]" priority />
              </Link>
              <nav className="hidden lg:flex items-center gap-6 xl:gap-10 px-8 xl:px-10 py-3 bg-white/15 backdrop-blur-2xl rounded-full border border-white/30 shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
                <Link href="/" className="text-white text-sm font-medium hover:underline hover:underline-offset-4 transition-all">Home</Link>
                <Link href="/about" className="text-white text-sm font-medium hover:underline hover:underline-offset-4 transition-all">About Us</Link>
                <Link href="/businesses" className="text-white text-sm font-medium hover:underline hover:underline-offset-4 transition-all">Our Businesses</Link>
                <Link href="/impact" className="text-white text-sm font-medium hover:underline hover:underline-offset-4 transition-all">Impact</Link>
                <Link href="/news" className="text-white text-sm font-medium hover:underline hover:underline-offset-4 transition-all">News</Link>
                <Link href="/careers" className="text-white text-sm font-medium hover:underline hover:underline-offset-4 transition-all">Careers</Link>
              </nav>
              <Link href="/contact" className="hidden lg:inline-flex items-center gap-2 bg-white text-[#0e172e] px-4 xl:px-6 py-2 xl:py-2.5 rounded-full text-sm font-semibold hover:bg-gray-100 transition-all">
                Have Questions? <span className="text-lg">↗</span>
              </Link>
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden z-50 p-2 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white hover:bg-white/25 transition-all" aria-label="Toggle menu">
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
          <div className={`lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`} onClick={closeMobileMenu} />
          <div className={`lg:hidden fixed top-0 right-0 bottom-0 w-[280px] sm:w-[320px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
            <div className="p-6 pt-20">
              <nav className="flex flex-col gap-6">
                {[{ label: "Home", href: "/" }, { label: "About Us", href: "/about" }, { label: "Our Businesses", href: "/businesses" }, { label: "Impact", href: "/impact" }, { label: "News", href: "/news" }, { label: "Careers", href: "/careers" }].map(({ label, href }) => (
                  <Link key={label} href={href} onClick={closeMobileMenu} className="text-foreground text-lg font-medium hover:text-primary transition-colors border-b border-border pb-4">{label}</Link>
                ))}
                <Link href="/contact" onClick={closeMobileMenu} className="mt-4 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-base font-semibold hover:opacity-90 transition-all">
                  Have Questions? <span className="text-lg">↗</span>
                </Link>
              </nav>
            </div>
          </div>
        </nav>

        <img src="https://raw.githubusercontent.com/DannyYo696/svillage/73d8a747c12112116d02da6fe966140b72eba548/about-hero.webp" alt="About Us" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        <div className="absolute inset-0 flex items-center pt-16 sm:pt-20 md:pt-32">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl">
              <p className="ml-0 sm:ml-2 text-1xl text-white/90 text-pretty leading-relaxed">Who We Are</p>
              <h1 className="ml-0 sm:ml-2 text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 text-balance">We Are Architects Of Transformation</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-primary mb-3 sm:mb-4">OUR STORY</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-balance">Champions of a prosperous Africa</h2>
              <div className="space-y-3 sm:space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
                <p>CapitalSage Holdings was born from a profound belief in Africa's potential and a commitment to building businesses that create lasting value for our continent. We are an indigenous conglomerate with a clear mission: to drive prosperity through strategic investments in sectors critical to Africa's growth.</p>
                <p>Since our founding, we have built a diverse portfolio spanning fintech, agribusiness, FMCG, and healthcare. Each business is guided by our core belief in the transformative power of enterprise to uplift communities, create opportunities, and build a more prosperous future.</p>
                <p>Our approach combines global best practices with deep local knowledge, ensuring that our businesses are not only profitable but also sustainable and impactful. We invest in people, technology, and infrastructure to create businesses that will thrive for generations.</p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-2xl sm:rounded-3xl transform rotate-3 translate-x-2 sm:translate-x-4 translate-y-2 sm:translate-y-4" />
              <img src="/african-business-leaders-diverse-team-modern-offic.jpg" alt="Our Team" className="relative w-full h-auto rounded-2xl sm:rounded-3xl shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative py-24 overflow-hidden cinematic-section">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/40 to-background" />
        <div className="absolute inset-0 glow-left" />
        <div className="absolute inset-0 glow-right" />
        <div className="relative container mx-auto px-4 sm:px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
            <div className="cinematic-block">
              <span className="eyebrow text-primary">Our Mission</span>
              <h3 className="cinematic-heading">Building businesses that create<span className="highlight-primary">lasting prosperity</span></h3>
              <p className="cinematic-text">To build world-class businesses that create economic opportunity, drive sustainable development, and contribute to a prosperous Africa where everyone can thrive.</p>
              <div className="accent-line primary-line" />
            </div>
            <div className="cinematic-block">
              <span className="eyebrow text-[#FF6400]">Our Vision</span>
              <h3 className="cinematic-heading">Africa's most respected<span className="highlight-secondary">value-creating conglomerate</span></h3>
              <p className="cinematic-text">To be Africa's most respected conglomerate, recognized for building businesses that transform lives, strengthen communities, and elevate the continent's role in the global economy.</p>
              <div className="accent-line secondary-line" />
            </div>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-12 sm:py-16 md:py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <p className="text-xs sm:text-sm font-semibold text-primary mb-2 sm:mb-4">OUR SECTORS</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-2 sm:mb-4">Companies Driving Africa Forward</h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-4">Each sector is united by our mission to build prosperity across the continent</p>
          </div>
          <div className="relative h-[400px] sm:h-[500px] md:h-[600px] rounded-xl sm:rounded-2xl overflow-hidden">
            {subsidiaries.map((subsidiary, index) => (
              <div key={index} className={`absolute inset-0 transition-all duration-1000 ${index === currentSubsidiary ? "opacity-100 scale-100 z-10" : "opacity-0 scale-95 z-0"}`}>
                <div className="relative h-full">
                  <img src={subsidiary.image || "/placeholder.svg"} alt={subsidiary.name} className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 bg-gradient-to-r ${subsidiary.color} opacity-90`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`text-center text-white max-w-4xl px-4 sm:px-6 transition-all duration-1000 delay-200 ${index === currentSubsidiary ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                      <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 md:mb-6">{subsidiary.name}</h3>
                      <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-4 sm:mb-6 md:mb-8 text-white/90 text-pretty leading-relaxed">{subsidiary.description}</p>
                      <div className="flex items-center justify-center gap-6 sm:gap-8 md:gap-12 mb-4 sm:mb-6 md:mb-8">
                        <div>
                          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">{subsidiary.stats.value}</div>
                          <div className="text-sm sm:text-base md:text-lg text-white/80">{subsidiary.stats.label}</div>
                        </div>
                      </div>
                      <Button size="lg" variant="secondary" className="group text-sm sm:text-base">Learn More <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" /></Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="absolute bottom-4 sm:bottom-8 left-0 right-0 z-20">
              <div className="flex justify-center gap-2 sm:gap-3">
                {subsidiaries.map((_, index) => (
                  <button key={index} onClick={() => setCurrentSubsidiary(index)} className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 ${index === currentSubsidiary ? "w-12 sm:w-16 bg-white" : "w-1.5 sm:w-2 bg-white/50 hover:bg-white/70"}`} aria-label={`Go to subsidiary ${index + 1}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Brands */}
      <section className="py-12 sm:py-16 md:py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-3xl font-light text-center text-primary mb-8 sm:mb-12 md:mb-16">Our Brands</h2>
          <div className="relative">
            <div className="logo-slideshow-container">
              <div className="logo-slideshow">
                {[
                  { src: "https://raw.githubusercontent.com/DannyYo696/svillage/020ff1ae5b3bb0c2920c0e5492f837030df8b927/ercas.webp", alt: "Ercas" },
                  { src: "https://raw.githubusercontent.com/DannyYo696/svillage/5106b8decc4f888f7eec06c8640b389ebfc62b4c/bestwestern-logo.png", alt: "Best Western Hospital" },
                  { src: "https://raw.githubusercontent.com/DannyYo696/svillage/2b2f21efc5ff64eb4f6b99eed5a648a83b969d0d/jv-foods.webp", alt: "Johnvents Foods" },
                  { src: "https://raw.githubusercontent.com/DannyYo696/svillage/2b2f21efc5ff64eb4f6b99eed5a648a83b969d0d/jv-farms.webp", alt: "JV Farms" },
                  { src: "https://raw.githubusercontent.com/DannyYo696/svillage/2b2f21efc5ff64eb4f6b99eed5a648a83b969d0d/jv-trading.webp", alt: "JV Trading" },
                  { src: "https://raw.githubusercontent.com/DannyYo696/svillage/2b2f21efc5ff64eb4f6b99eed5a648a83b969d0d/noble-eagle.webp", alt: "Noble Eagle" },
                  { src: "https://raw.githubusercontent.com/DannyYo696/svillage/2b2f21efc5ff64eb4f6b99eed5a648a83b969d0d/kolomonilogo.webp", alt: "Kolomoni" },
                ].flatMap((logo, i) => [
                  <div key={`${logo.alt}-a-${i}`} className="logo-card"><img src={logo.src} alt={logo.alt} /></div>,
                  <div key={`${logo.alt}-b-${i}`} className="logo-card"><img src={logo.src} alt={logo.alt} /></div>,
                ])}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products */}
      <section className="py-12 sm:py-16 md:py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-3xl font-light text-center text-primary mb-8 sm:mb-12 md:mb-16">Our Products</h2>
          <div className="relative">
            <div className="logo-slideshow-container">
              <div className="logo-slideshow">
                {[
                  { src: "https://raw.githubusercontent.com/DannyYo696/svillage/2b2f21efc5ff64eb4f6b99eed5a648a83b969d0d/premium-cocoa.webp", alt: "Cocoa Products" },
                  { src: "https://raw.githubusercontent.com/DannyYo696/svillage/2b2f21efc5ff64eb4f6b99eed5a648a83b969d0d/pure-cocoa.webp", alt: "Pure Cocoa Powder" },
                  { src: "https://raw.githubusercontent.com/DannyYo696/svillage/2b2f21efc5ff64eb4f6b99eed5a648a83b969d0d/oluji-logos.webp", alt: "Oluji" },
                ].flatMap((p, i) => [
                  <div key={`${p.alt}-a-${i}`} className="logo-card"><img src={p.src} alt={p.alt} /></div>,
                  <div key={`${p.alt}-b-${i}`} className="logo-card"><img src={p.src} alt={p.alt} /></div>,
                ])}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <p className="text-xs sm:text-sm font-semibold text-primary mb-2 sm:mb-4">OUR VALUES</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2 sm:mb-4">The principles that guide us</h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-4">Our values are the foundation of everything we do, shaping our culture and driving our success</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {values.map((value, index) => (
              <div key={index} onMouseEnter={() => setHoveredValue(index)} onMouseLeave={() => setHoveredValue(null)} className={`group relative p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-xl transition-all duration-500 ${hoveredValue === index ? "scale-105" : ""}`}>
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl ${value.color} flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform`}>
                  <value.icon className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2 sm:mb-3">{value.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-primary mb-4">OUR JOURNEY</p>
            <h2 className="text-5xl font-bold text-foreground mb-4">Building Africa's future</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Key milestones in our journey to create lasting impact across the continent</p>
          </div>
          <div className="relative">
            <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-primary/30 md:left-1/2 md:w-1 transform md:-translate-x-1/2" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className={`w-full md:flex-1 md:${index % 2 === 0 ? "text-right" : "text-left"}`}>
                    <div className="group inline-block">
                      <div className="p-8 bg-card border border-border rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-105">
                        <div className="text-4xl font-bold text-primary mb-3">{milestone.year}</div>
                        <h3 className="text-2xl font-bold text-foreground mb-2">{milestone.title}</h3>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute left-3 top-10 z-10 w-3 h-3 rounded-full bg-primary md:static md:w-6 md:h-6" />
                  <div className="hidden md:flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section id="leadership" className="py-12 sm:py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <p className="text-xs sm:text-sm font-semibold text-primary mb-2 sm:mb-4">LEADERSHIP</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2 sm:mb-4">Meet our leadership team</h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-4">Experienced leaders driving innovation and excellence across our businesses</p>
          </div>

          {/* Tabs */}
          <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 mb-8 sm:mb-12 md:mb-16">
            {(["board", "management", "mds"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${activeTab === tab ? "bg-primary text-white shadow-lg scale-105" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
              >
                {tab === "board" ? "Directors" : tab === "management" ? "Executive Management" : "Business MDs"}
              </button>
            ))}
          </div>

          {/* Leaders Grid */}
          {activeTab === "board" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {boardOfDirectors.map((leader, index) => <LeaderCard key={leader.slug} leader={leader} index={index} />)}
            </div>
          ) : activeTab === "management" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {managementTeam.map((leader, index) => <LeaderCard key={leader.slug} leader={leader} index={index} />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {businessMDs.map((leader, index) => <LeaderCard key={leader.slug} leader={leader} index={index} />)}
            </div>
          )}
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-12 sm:py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <p className="text-xs sm:text-sm font-semibold text-primary mb-2 sm:mb-4">RECOGNITION</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2 sm:mb-4">Awards & Accolades</h2>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-4">Recognition for our commitment to excellence and impact</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { title: "Best Agribusiness Company", event: "Nigeria Agribusiness Awards 2023", desc: "Recognized for innovation in cocoa processing and farmer empowerment" },
              { title: "Top Financial Inclusion Leader", event: "African Fintech Summit 2022", desc: "Acknowledged for expanding access to financial services" },
              { title: "Excellence in Healthcare Delivery", event: "West Africa Health Awards 2024", desc: "Honored for quality diagnostic services and community impact" },
            ].map((award, i) => (
              <div key={i} className={`bg-card p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-border hover:shadow-lg transition-shadow ${i === 2 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                <Award className="h-10 w-10 sm:h-12 sm:w-12 text-primary mb-3 sm:mb-4" />
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">{award.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-2">{award.event}</p>
                <p className="text-xs sm:text-sm text-muted-foreground/80">{award.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 md:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-primary to-primary/80 p-8 sm:p-12 md:p-16 text-center">
            <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 text-balance">Join us in building Africa's future</h2>
              <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">Discover opportunities to collaborate, invest, or join our team</p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Button size="lg" variant="secondary" className="group text-sm sm:text-base">Explore Careers <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" /></Button>
                <Button size="lg" variant="outline" className="bg-white/10 text-white border-white hover:bg-white hover:text-primary text-sm sm:text-base">Contact Us</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 py-8 sm:py-12 md:py-16 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12 mb-8 sm:mb-12">
            <div>
              <h3 className="font-bold text-foreground mb-3 sm:mb-4 text-base sm:text-lg">About Us</h3>
              <ul className="space-y-2 sm:space-y-3 text-muted-foreground text-sm sm:text-base">
                <li><Link href="/about" className="hover:text-foreground transition-colors">Who We Are</Link></li>
                <li><Link href="/about#leadership" className="hover:text-foreground transition-colors">Leadership</Link></li>
                <li><Link href="/about#awards" className="hover:text-foreground transition-colors">Awards & Recognition</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-3 sm:mb-4 text-base sm:text-lg">Our Businesses</h3>
              <ul className="space-y-2 sm:space-y-3 text-muted-foreground text-sm sm:text-base">
                <li><Link href="/businesses/fintech" className="hover:text-foreground transition-colors">Fintech</Link></li>
                <li><Link href="/businesses/agribusiness" className="hover:text-foreground transition-colors">Agribusiness & FMCG</Link></li>
                <li><Link href="/businesses/healthcare" className="hover:text-foreground transition-colors">Healthcare</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-3 sm:mb-4 text-base sm:text-lg">Resources</h3>
              <ul className="space-y-2 sm:space-y-3 text-muted-foreground text-sm sm:text-base">
                <li><Link href="/news" className="hover:text-foreground transition-colors">News</Link></li>
                <li><Link href="/impact" className="hover:text-foreground transition-colors">Impact Stories</Link></li>
                <li><Link href="/news#press" className="hover:text-foreground transition-colors">Press Releases</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-3 sm:mb-4 text-base sm:text-lg">Connect</h3>
              <ul className="space-y-2 sm:space-y-3 text-muted-foreground text-sm sm:text-base">
                <li><Link href="/careers" className="hover:text-foreground transition-colors">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact Us</Link></li>
                <li><Link href="/contact#investors" className="hover:text-foreground transition-colors">Investors</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-6 sm:pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-muted-foreground">
            <p className="text-center sm:text-left">© 2025 CapitalSage Holdings. All rights reserved.</p>
            <div className="flex gap-4 sm:gap-6">
              <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}