import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle,
  ChevronDown,
  Clock,
  Gift,
  GraduationCap,
  Loader2,
  MapPin,
  Medal,
  Menu,
  Shield,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Board, Plan } from "./backend.d";
import { useSubmitRegistration } from "./hooks/useQueries";

// ─── Intersection Observer hook for fade-in ───────────────────────────────────
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// ─── Countdown Timer ──────────────────────────────────────────────────────────
function useCountdown() {
  const [target] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.getTime();
  });
  const [time, setTime] = useState({
    days: 7,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  useEffect(() => {
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return time;
}

// ─── Registration Modal ───────────────────────────────────────────────────────
function RegistrationModal({
  open,
  onClose,
  initialPlan,
}: {
  open: boolean;
  onClose: () => void;
  initialPlan?: string;
}) {
  const [form, setForm] = useState({
    name: "",
    grade: "",
    board: "" as Board | "",
    plan: (initialPlan || "") as Plan | "",
    phone: "",
    email: "",
  });
  const [success, setSuccess] = useState(false);
  const { mutate, isPending } = useSubmitRegistration();

  useEffect(() => {
    if (open) {
      setForm((f) => ({ ...f, plan: (initialPlan || "") as Plan | "" }));
      setSuccess(false);
    }
  }, [open, initialPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name ||
      !form.grade ||
      !form.board ||
      !form.plan ||
      !form.phone ||
      !form.email
    ) {
      toast.error("Please fill all fields");
      return;
    }
    mutate(
      {
        name: form.name,
        grade: form.grade,
        board: form.board as Board,
        plan: form.plan as Plan,
        phone: form.phone,
        email: form.email,
      },
      {
        onSuccess: () => {
          setSuccess(true);
          toast.success(
            "Registration successful! We will contact you shortly.",
          );
        },
        onError: () => toast.error("Registration failed. Please try again."),
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg" data-ocid="registration.dialog">
        <DialogHeader>
          <DialogTitle
            className="text-2xl font-bold"
            style={{ color: "#0A3D62" }}
          >
            Register Your Child
          </DialogTitle>
        </DialogHeader>
        {success ? (
          <div
            className="text-center py-8"
            data-ocid="registration.success_state"
          >
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Registration Successful! 🎉
            </h3>
            <p className="text-gray-600">
              We'll contact you within 24 hours to confirm your enrollment.
            </p>
            <Button
              onClick={onClose}
              className="mt-6"
              style={{ background: "#0A3D62" }}
              data-ocid="registration.close_button"
            >
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="reg-name">Student Name *</Label>
              <Input
                id="reg-name"
                placeholder="Enter student name"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                data-ocid="registration.input"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="reg-grade">Class *</Label>
                <Select
                  value={form.grade}
                  onValueChange={(v) => setForm((f) => ({ ...f, grade: v }))}
                >
                  <SelectTrigger id="reg-grade" data-ocid="registration.select">
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 12 }, (_, i) => (
                      <SelectItem key={`class-${i + 1}`} value={String(i + 1)}>
                        Class {i + 1}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="reg-board">Board *</Label>
                <Select
                  value={form.board}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, board: v as Board }))
                  }
                >
                  <SelectTrigger id="reg-board">
                    <SelectValue placeholder="Select board" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={Board.CBSE}>CBSE</SelectItem>
                    <SelectItem value={Board.ICSE}>ICSE</SelectItem>
                    <SelectItem value={Board.IB}>IB</SelectItem>
                    <SelectItem value={Board.StateBoard}>
                      State Board
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="reg-plan">Plan *</Label>
              <Select
                value={form.plan}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, plan: v as Plan }))
                }
              >
                <SelectTrigger id="reg-plan">
                  <SelectValue placeholder="Select plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={Plan.basic}>Basic – ₹999</SelectItem>
                  <SelectItem value={Plan.silver}>Silver – ₹1,999</SelectItem>
                  <SelectItem value={Plan.golden}>Golden – ₹3,999</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="reg-phone">Parent Phone *</Label>
              <Input
                id="reg-phone"
                placeholder="+91 XXXXX XXXXX"
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
                data-ocid="registration.input"
              />
            </div>
            <div>
              <Label htmlFor="reg-email">Parent Email *</Label>
              <Input
                id="reg-email"
                type="email"
                placeholder="parent@email.com"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                data-ocid="registration.input"
              />
            </div>
            <Button
              type="submit"
              disabled={isPending}
              className="w-full text-lg py-6"
              style={{
                background: "linear-gradient(135deg, #0A3D62, #F39C12)",
              }}
              data-ocid="registration.submit_button"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />{" "}
                  Submitting...
                </>
              ) : (
                "Submit Registration 🚀"
              )}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const countdown = useCountdown();

  const openModal = useCallback((plan?: string) => {
    setSelectedPlan(plan);
    setModalOpen(true);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  // Refs for fade-in sections
  const whyRef = useFadeIn();
  const productsRef = useFadeIn();
  const rankingRef = useFadeIn();
  const pricingRef = useFadeIn();
  const howRef = useFadeIn();
  const rewardsRef = useFadeIn();
  const countdownRef = useFadeIn();
  const leaderboardRef = useFadeIn();
  const trustRef = useFadeIn();
  const achieversRef = useFadeIn();
  const paymentRef = useFadeIn();
  const ctaRef = useFadeIn();

  const leaderboard = [
    {
      rank: 1,
      name: "Arjun Sharma",
      city: "Delhi",
      score: "98/100",
      board: "CBSE",
    },
    {
      rank: 2,
      name: "Priya Patel",
      city: "Mumbai",
      score: "96/100",
      board: "ICSE",
    },
    {
      rank: 3,
      name: "Rahul Verma",
      city: "Bengaluru",
      score: "95/100",
      board: "CBSE",
    },
    {
      rank: 4,
      name: "Sneha Gupta",
      city: "Chennai",
      score: "94/100",
      board: "State Board",
    },
    {
      rank: 5,
      name: "Amit Singh",
      city: "Kolkata",
      score: "93/100",
      board: "CBSE",
    },
  ];

  const toppers = [
    {
      name: "Aarav Mehta",
      class: "Class 10",
      rank: "All India Rank 1",
      score: "99/100",
      board: "CBSE",
    },
    {
      name: "Diya Sharma",
      class: "Class 8",
      rank: "All India Rank 2",
      score: "98/100",
      board: "ICSE",
    },
    {
      name: "Rohan Nair",
      class: "Class 12",
      rank: "All India Rank 3",
      score: "97/100",
      board: "CBSE",
    },
  ];

  return (
    <div className="font-poppins bg-white overflow-x-hidden">
      <Toaster richColors position="top-center" />

      {/* ── NAVBAR ── */}
      <nav
        className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm"
        id="home"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img
                src="/assets/uploads/img-20260326-wa0021-019d29d5-4e89-75cd-97e1-ce33a3a0b64b-1.jpg"
                alt="My India Rank Logo"
                className="h-10 w-auto object-contain"
              />
              <span
                className="font-bold text-lg hidden sm:block"
                style={{ color: "#0A3D62" }}
              >
                My India Rank
              </span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              {[
                ["Home", "home"],
                ["Products", "products"],
                ["Pricing", "pricing"],
                ["How It Works", "how-it-works"],
                ["Contact", "contact"],
              ].map(([label, id]) => (
                <button
                  type="button"
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="text-sm font-medium hover:text-[#F39C12] transition-colors"
                  style={{ color: "#0A3D62" }}
                  data-ocid={`nav.${id.replace(/-/g, "_")}.link`}
                >
                  {label}
                </button>
              ))}
              <Button
                onClick={() => openModal()}
                className="rounded-full px-5 text-white font-semibold"
                style={{
                  background: "linear-gradient(135deg, #F39C12, #e67e22)",
                }}
                data-ocid="nav.register.button"
              >
                Register Now
              </Button>
            </div>
            <button
              type="button"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-ocid="nav.menu.toggle"
            >
              {mobileMenuOpen ? (
                <X size={24} style={{ color: "#0A3D62" }} />
              ) : (
                <Menu size={24} style={{ color: "#0A3D62" }} />
              )}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
            {[
              ["Home", "home"],
              ["Products", "products"],
              ["Pricing", "pricing"],
              ["How It Works", "how-it-works"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <button
                type="button"
                key={id}
                onClick={() => scrollTo(id)}
                className="block w-full text-left text-sm font-medium py-2"
                style={{ color: "#0A3D62" }}
              >
                {label}
              </button>
            ))}
            <Button
              onClick={() => {
                openModal();
                setMobileMenuOpen(false);
              }}
              className="w-full rounded-full text-white"
              style={{
                background: "linear-gradient(135deg, #F39C12, #e67e22)",
              }}
              data-ocid="nav.register_mobile.button"
            >
              Register Now
            </Button>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0A3D62 0%, #1a5a8a 50%, #0d2f4a 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <img
            src="/assets/uploads/img-20260326-wa0075-019d29d5-51b0-7747-8ed6-ee43228192f1-10.jpg"
            alt="Students studying"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(10,61,98,0.85) 0%, rgba(10,61,98,0.7) 100%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl">
            <div className="flex flex-wrap gap-2 mb-6">
              {["CBSE", "ICSE", "IB", "State Board"].map((b) => (
                <span
                  key={b}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white border border-white/30"
                >
                  {b}
                </span>
              ))}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Know Your Child's School Syllabus
              <span className="block" style={{ color: "#F39C12" }}>
                Rank Across India
              </span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl">
              India's most trusted academic ranking platform. Test your child's
              knowledge and discover where they stand among students across all
              28 states.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Button
                onClick={() => openModal()}
                size="lg"
                className="text-white font-bold px-8 py-4 text-lg rounded-full"
                style={{
                  background: "linear-gradient(135deg, #F39C12, #e67e22)",
                }}
                data-ocid="hero.register.button"
              >
                Register Now 🚀
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="font-bold px-8 py-4 text-lg rounded-full border-2 border-white text-white bg-transparent hover:bg-white/10"
                data-ocid="hero.demo.button"
                onClick={() => setDemoModalOpen(true)}
              >
                Start Free Demo
              </Button>
            </div>
            <div className="flex flex-wrap gap-6 text-white/90 text-sm font-medium">
              {["50,000+ Students", "28 States", "Trusted by Parents"].map(
                (s) => (
                  <span key={s} className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-[#F39C12]" />
                    {s}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-white/60" />
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section id="why" className="py-20 bg-gray-50">
        <div
          ref={whyRef}
          className="section-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <h2
              className="text-3xl sm:text-4xl font-bold mb-4"
              style={{ color: "#0A3D62" }}
            >
              Why Choose My India Rank?
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              We provide the most comprehensive and reliable academic ranking
              system for students across India
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  icon: <BarChart3 className="w-7 h-7" />,
                  title: "All India Ranking System",
                  desc: "Compare your child's performance with students across all 28 states",
                },
                {
                  icon: <BookOpen className="w-7 h-7" />,
                  title: "Weekly Chapter Tests",
                  desc: "Structured weekly tests aligned with school curriculum",
                },
                {
                  icon: <Zap className="w-7 h-7" />,
                  title: "Instant Results",
                  desc: "Get detailed analysis and rank within minutes of test completion",
                },
                {
                  icon: <Gift className="w-7 h-7" />,
                  title: "Cash Rewards & Gifts",
                  desc: "Win exciting prizes, medals, and cash rewards for top performance",
                },
                {
                  icon: <Target className="w-7 h-7" />,
                  title: "Competitive Exam Prep",
                  desc: "Foundation-level preparation for IIT-JEE, NEET, and Olympiads",
                },
              ].map((f, i) => (
                <div
                  key={f.title}
                  className={`bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow ${i === 4 ? "sm:col-span-2" : ""}`}
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-white mb-4"
                    style={{
                      background: "linear-gradient(135deg, #0A3D62, #1a6fa8)",
                    }}
                  >
                    {f.icon}
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">{f.title}</h3>
                  <p className="text-gray-500 text-sm">{f.desc}</p>
                </div>
              ))}
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl float-anim">
              <img
                src="/assets/uploads/img-20260326-wa0068-019d29d5-51ca-72aa-99a3-46212e7fbd9f-11.jpg"
                alt="Education illustration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR PRODUCTS ── */}
      <section id="products" className="py-20 bg-white">
        <div
          ref={productsRef}
          className="section-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <h2
              className="text-3xl sm:text-4xl font-bold mb-4"
              style={{ color: "#0A3D62" }}
            >
              Our Products
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Choose from our range of competitive examinations designed for
              students of all boards
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: <Award className="w-8 h-8" />,
                title: "India Academic Excellence Test (IAET)",
                desc: "Comprehensive testing of school syllabus knowledge. Get your child's All India Rank based on CBSE/ICSE/State Board curriculum.",
                color: "#0A3D62",
              },
              {
                icon: <Trophy className="w-8 h-8" />,
                title: "India Olympiad Excellence Test (IOET)",
                desc: "Olympiad-level questions for advanced learners. Prepare for national and international Olympiad competitions.",
                color: "#F39C12",
              },
              {
                icon: <GraduationCap className="w-8 h-8" />,
                title: "IIT-JEE / NEET Foundation MCQ Exam",
                desc: "Early foundation preparation for IIT-JEE and NEET. MCQ-based exam pattern mirroring actual competitive exams.",
                color: "#0A3D62",
              },
            ].map((p, i) => (
              <div
                key={p.title}
                className="bg-white rounded-2xl border-2 border-gray-100 p-8 hover:border-[#0A3D62] hover:shadow-card-hover transition-all group"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6"
                  style={{
                    background:
                      i === 1
                        ? "linear-gradient(135deg, #F39C12, #e67e22)"
                        : "linear-gradient(135deg, #0A3D62, #1a6fa8)",
                  }}
                >
                  {p.icon}
                </div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: "#0A3D62" }}
                >
                  {p.title}
                </h3>
                <p className="text-gray-500 mb-6 text-sm leading-relaxed">
                  {p.desc}
                </p>
                <Button
                  onClick={() => openModal()}
                  className="w-full text-white font-semibold rounded-xl"
                  style={{
                    background:
                      i === 1
                        ? "linear-gradient(135deg, #F39C12, #e67e22)"
                        : "linear-gradient(135deg, #0A3D62, #1a6fa8)",
                  }}
                  data-ocid={`product.enroll.button.${i + 1}`}
                >
                  Enroll Now
                </Button>
              </div>
            ))}
          </div>
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img
              src="/assets/uploads/img-20260326-wa0072-019d29d5-4f81-74a1-ab0c-f13e23076d73-7.jpg"
              alt="MCQ exam dashboard"
              className="w-full object-contain bg-gray-50"
            />
          </div>
        </div>
      </section>

      {/* ── ALL INDIA RANKING ── */}
      <section
        className="py-20"
        style={{
          background: "linear-gradient(135deg, #0A3D62 0%, #0d2f4a 100%)",
        }}
      >
        <div
          ref={rankingRef}
          className="section-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/assets/uploads/img-20260326-wa0074-019d29d5-4e8c-73ac-a9fb-9587eb1fa1e6-2.jpg"
                alt="India map with trophy"
                className="w-full rounded-3xl shadow-2xl float-anim"
              />
            </div>
            <div className="text-white">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Compete Across India &
                <span className="block" style={{ color: "#F39C12" }}>
                  Achieve Top Rank
                </span>
              </h2>
              <p className="text-blue-200 text-lg mb-8">
                Join thousands of students from every corner of India and see
                where your child truly stands on the national stage.
              </p>
              <div className="grid grid-cols-3 gap-3 sm:gap-6">
                {[
                  { val: "50,000+", label: "Students" },
                  { val: "500+", label: "Cities" },
                  { val: "₹10 Lakh+", label: "In Prizes" },
                ].map((s) => (
                  <div
                    key={s.val}
                    className="bg-white/10 rounded-2xl p-3 sm:p-6 text-center border border-white/20 overflow-hidden"
                  >
                    <div
                      className="text-lg sm:text-2xl font-bold whitespace-nowrap"
                      style={{ color: "#F39C12" }}
                    >
                      {s.val}
                    </div>
                    <div className="text-blue-200 text-sm mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div
          ref={pricingRef}
          className="section-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-4">
            <h2
              className="text-3xl sm:text-4xl font-bold mb-2"
              style={{ color: "#0A3D62" }}
            >
              Choose Your Plan
            </h2>
            <p className="text-[#F39C12] font-bold text-lg">
              ⚡ Limited Seats Available – Enroll Now!
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {/* Basic */}
            <div
              className="bg-white rounded-3xl p-8 border-2 border-green-400 shadow-card hover:shadow-card-hover transition-shadow relative"
              data-ocid="pricing.basic.card"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3
                    className="font-bold text-xl"
                    style={{ color: "#0A3D62" }}
                  >
                    Basic
                  </h3>
                  <span className="text-green-600 text-sm font-medium">
                    Starter Plan
                  </span>
                </div>
              </div>
              <div className="mb-6">
                <span
                  className="text-4xl font-bold"
                  style={{ color: "#0A3D62" }}
                >
                  ₹999
                </span>
                <span className="text-gray-500 text-sm ml-2">/year</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "3 Subjects",
                  "Instant Results",
                  "E-books Included",
                  "Certificate of Excellence",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-sm text-gray-600"
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />{" "}
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => openModal("basic")}
                className="w-full rounded-xl font-bold text-white"
                style={{ background: "#0A3D62" }}
                data-ocid="pricing.basic.button"
              >
                Select Plan
              </Button>
            </div>

            {/* Silver - Most Popular */}
            <div
              className="bg-white rounded-3xl p-8 border-2 shadow-2xl relative transform scale-105"
              style={{ borderColor: "#0A3D62" }}
              data-ocid="pricing.silver.card"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span
                  className="px-6 py-2 rounded-full text-white text-sm font-bold"
                  style={{
                    background: "linear-gradient(135deg, #F39C12, #e67e22)",
                  }}
                >
                  ⭐ Most Popular
                </span>
              </div>
              <div className="flex items-center gap-3 mb-6 mt-2">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: "#0A3D62" }}
                >
                  <Medal className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3
                    className="font-bold text-xl"
                    style={{ color: "#0A3D62" }}
                  >
                    Silver
                  </h3>
                  <span className="text-[#F39C12] text-sm font-medium">
                    Best Seller
                  </span>
                </div>
              </div>
              <div className="mb-6">
                <span
                  className="text-4xl font-bold"
                  style={{ color: "#0A3D62" }}
                >
                  ₹1,999
                </span>
                <span className="text-gray-500 text-sm ml-2">/year</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "4 Subjects",
                  "Weekly Tests",
                  "E-books Included",
                  "Certificate + Medal",
                  "Detailed Analytics",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-sm text-gray-600"
                  >
                    <CheckCircle
                      className="w-4 h-4 flex-shrink-0"
                      style={{ color: "#0A3D62" }}
                    />{" "}
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => openModal("silver")}
                className="w-full rounded-xl font-bold text-white text-lg py-6"
                style={{
                  background: "linear-gradient(135deg, #0A3D62, #F39C12)",
                }}
                data-ocid="pricing.silver.button"
              >
                Select Plan
              </Button>
            </div>

            {/* Golden */}
            <div
              className="bg-white rounded-3xl p-8 border-2 shadow-card hover:shadow-card-hover transition-shadow relative"
              style={{ borderColor: "#D4A017" }}
              data-ocid="pricing.golden.card"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span
                  className="px-6 py-2 rounded-full text-white text-sm font-bold"
                  style={{
                    background: "linear-gradient(135deg, #D4A017, #F39C12)",
                  }}
                >
                  🏆 Best Value
                </span>
              </div>
              <div className="flex items-center gap-3 mb-6 mt-2">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #D4A017, #F39C12)",
                  }}
                >
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3
                    className="font-bold text-xl"
                    style={{ color: "#0A3D62" }}
                  >
                    Golden
                  </h3>
                  <span
                    className="font-medium text-sm"
                    style={{ color: "#D4A017" }}
                  >
                    Premium Plan
                  </span>
                </div>
              </div>
              <div className="mb-6">
                <span
                  className="text-4xl font-bold"
                  style={{ color: "#0A3D62" }}
                >
                  ₹3,999
                </span>
                <span className="text-gray-500 text-sm ml-2">/year</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "6 Subjects",
                  "Cash Prize Eligible",
                  "Free Gift",
                  "Scholarship Awards",
                  "Certificate + Trophy",
                  "Priority Support",
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-sm text-gray-600"
                  >
                    <CheckCircle
                      className="w-4 h-4 flex-shrink-0"
                      style={{ color: "#D4A017" }}
                    />{" "}
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => openModal("golden")}
                className="w-full rounded-xl font-bold text-white"
                style={{
                  background: "linear-gradient(135deg, #D4A017, #F39C12)",
                }}
                data-ocid="pricing.golden.button"
              >
                Select Plan
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-20 bg-white">
        <div
          ref={howRef}
          className="section-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ color: "#0A3D62" }}
            >
              How It Works
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {[
              {
                step: 1,
                title: "Register",
                desc: "Sign up with your child's details and choose a plan",
                icon: <Users className="w-8 h-8" />,
              },
              {
                step: 2,
                title: "Take Weekly Test",
                desc: "Access chapter-wise tests from your dashboard",
                icon: <BookOpen className="w-8 h-8" />,
              },
              {
                step: 3,
                title: "Get Rank",
                desc: "Receive instant results and your All India Rank",
                icon: <BarChart3 className="w-8 h-8" />,
              },
              {
                step: 4,
                title: "Earn Rewards",
                desc: "Win cash prizes, medals, and scholarships",
                icon: <Trophy className="w-8 h-8" />,
              },
            ].map((s, i) => (
              <div key={s.title} className="text-center relative">
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-3/4 w-1/2 h-0.5 bg-gradient-to-r from-[#0A3D62] to-[#F39C12]" />
                )}
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white mx-auto mb-4 relative z-10"
                  style={{
                    background: "linear-gradient(135deg, #0A3D62, #F39C12)",
                  }}
                >
                  {s.icon}
                </div>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold mx-auto mb-3"
                  style={{ background: "#F39C12" }}
                >
                  {s.step}
                </div>
                <h3
                  className="font-bold text-lg mb-2"
                  style={{ color: "#0A3D62" }}
                >
                  {s.title}
                </h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img
              src="/assets/uploads/img-20260326-wa0072-019d29d5-4f81-74a1-ab0c-f13e23076d73-7.jpg"
              alt="Dashboard"
              className="w-full object-contain bg-gray-50"
            />
          </div>
        </div>
      </section>

      {/* ── REWARDS ── */}
      <section
        className="py-20"
        style={{
          background: "linear-gradient(135deg, #f0f8ff 0%, #e8f4fd 100%)",
        }}
      >
        <div
          ref={rewardsRef}
          className="section-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ color: "#0A3D62" }}
            >
              Exciting Rewards Await!
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 gap-6">
              {[
                {
                  icon: "💰",
                  title: "Cash Prize",
                  desc: "Win up to ₹50,000 for top rankers",
                },
                {
                  icon: "🎁",
                  title: "Free Gifts",
                  desc: "Exciting gifts for all plan holders",
                },
                {
                  icon: "🥇",
                  title: "Medal & Trophy",
                  desc: "Physical medals and trophies for top 3",
                },
                {
                  icon: "🎓",
                  title: "Scholarship",
                  desc: "Scholarship awards for meritorious students",
                },
              ].map((r) => (
                <div
                  key={r.title}
                  className="bg-white rounded-2xl p-6 shadow-card text-center hover:shadow-card-hover transition-shadow"
                >
                  <div className="text-4xl mb-3">{r.icon}</div>
                  <h3 className="font-bold mb-1" style={{ color: "#0A3D62" }}>
                    {r.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{r.desc}</p>
                </div>
              ))}
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl float-anim">
              <img
                src="/assets/uploads/img-20260326-wa0073-019d29d5-4f2e-76eb-988c-be4fd82f1e52-5.jpg"
                alt="Trophy rewards"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── COUNTDOWN ── */}
      <section
        className="py-16"
        style={{ background: "linear-gradient(135deg, #0A3D62, #1a5a8a)" }}
      >
        <div
          ref={countdownRef}
          className="section-fade-in max-w-4xl mx-auto px-4 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <Clock className="w-8 h-8" style={{ color: "#F39C12" }} />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Next Test Starts In:
            </h2>
          </div>
          <div className="grid grid-cols-4 gap-4 sm:gap-6">
            {[
              { val: countdown.days, label: "Days" },
              { val: countdown.hours, label: "Hours" },
              { val: countdown.minutes, label: "Minutes" },
              { val: countdown.seconds, label: "Seconds" },
            ].map((t) => (
              <div
                key={t.label}
                className="bg-white/10 rounded-2xl p-4 sm:p-6 border border-white/20"
              >
                <div
                  className="text-3xl sm:text-5xl font-bold countdown-digit"
                  style={{ color: "#F39C12" }}
                >
                  {String(t.val).padStart(2, "0")}
                </div>
                <div className="text-blue-200 text-xs sm:text-sm mt-2">
                  {t.label}
                </div>
              </div>
            ))}
          </div>
          <Button
            onClick={() => openModal()}
            className="mt-10 text-white font-bold px-10 py-4 text-lg rounded-full"
            style={{ background: "linear-gradient(135deg, #F39C12, #e67e22)" }}
            data-ocid="countdown.register.button"
          >
            Register Before Time Runs Out!
          </Button>
        </div>
      </section>

      {/* ── LEADERBOARD ── */}
      <section className="py-20 bg-white">
        <div
          ref={leaderboardRef}
          className="section-fade-in max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ color: "#0A3D62" }}
            >
              Top Rankers This Week
            </h2>
          </div>
          <div
            className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
            data-ocid="leaderboard.table"
          >
            <div
              className="px-6 py-4"
              style={{
                background: "linear-gradient(135deg, #0A3D62, #1a6fa8)",
              }}
            >
              <div className="grid grid-cols-5 text-white font-semibold text-sm">
                <span>Rank</span>
                <span>Name</span>
                <span>City</span>
                <span>Score</span>
                <span>Board</span>
              </div>
            </div>
            {leaderboard.map((s, i) => (
              <div
                key={s.name}
                className={`px-6 py-4 grid grid-cols-5 items-center text-sm border-b border-gray-50 hover:bg-blue-50 transition-colors ${i === 0 ? "bg-amber-50" : ""}`}
                data-ocid={`leaderboard.row.item.${i + 1}`}
              >
                <span className="font-bold">
                  {i === 0
                    ? "🥇"
                    : i === 1
                      ? "🥈"
                      : i === 2
                        ? "🥉"
                        : `#${s.rank}`}
                </span>
                <span className="font-semibold text-gray-800">{s.name}</span>
                <span className="text-gray-500">{s.city}</span>
                <span className="font-bold" style={{ color: "#0A3D62" }}>
                  {s.score}
                </span>
                <span>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                    {s.board}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST SECTION ── */}
      <section className="py-20 bg-gray-50">
        <div
          ref={trustRef}
          className="section-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ color: "#0A3D62" }}
            >
              Trusted by Parents Across India
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/assets/uploads/img-20260326-wa0071-019d29d5-4faf-7766-9a29-cd29da25e4d4-9.jpg"
                alt="Mother and student"
                className="rounded-2xl shadow-lg w-full h-60 object-cover"
              />
              <img
                src="/assets/uploads/img-20260326-wa0076-019d29d5-4f91-715f-9275-5f01811e765e-6.jpg"
                alt="Happy family"
                className="rounded-2xl shadow-lg w-full h-60 object-cover"
              />
            </div>
            <div className="space-y-6">
              {[
                {
                  name: "Sunita Sharma",
                  city: "Delhi",
                  text: "My son improved so much after joining My India Rank. His confidence has increased and he now actively participates in class. Highly recommended!",
                  stars: 5,
                },
                {
                  name: "Ramesh Patel",
                  city: "Gujarat",
                  text: "The weekly tests helped my daughter identify her weak areas. The All India Rank gave her motivation to study harder. Amazing platform!",
                  stars: 5,
                },
                {
                  name: "Kavitha Nair",
                  city: "Kerala",
                  text: "Transparent results, instant feedback, and wonderful prizes. My child won a medal and it boosted her self-esteem tremendously.",
                  stars: 5,
                },
              ].map((t) => (
                <div
                  key={t.name}
                  className="bg-white rounded-2xl p-6 shadow-card"
                >
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.stars }, (_, j) => j + 1).map(
                      (starNum) => (
                        <Star
                          key={`star-${starNum}`}
                          className="w-4 h-4 fill-[#F39C12] text-[#F39C12]"
                        />
                      ),
                    )}
                  </div>
                  <p className="text-gray-600 text-sm mb-3 italic">
                    "{t.text}"
                  </p>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "#0A3D62" }}
                  >
                    {t.name}{" "}
                    <span className="text-gray-400 font-normal">
                      · {t.city}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TOP ACHIEVERS ── */}
      <section className="py-20 bg-white">
        <div
          ref={achieversRef}
          className="section-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <h2
              className="text-3xl sm:text-4xl font-bold"
              style={{ color: "#0A3D62" }}
            >
              Our Top Achievers
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/assets/uploads/img-20260326-wa0069-019d29d5-4f43-76e6-82d7-167be96a2d64-4.jpg"
                alt="Student with certificate"
                className="rounded-3xl shadow-2xl w-full float-anim"
              />
            </div>
            <div className="space-y-6">
              {toppers.map((t, i) => (
                <div
                  key={t.name}
                  className="bg-white rounded-2xl p-6 border-2 shadow-card flex items-center gap-6"
                  style={{
                    borderColor:
                      i === 0 ? "#D4A017" : i === 1 ? "#C0C0C0" : "#CD7F32",
                  }}
                  data-ocid={`achievers.item.${i + 1}`}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                    style={{
                      background:
                        i === 0 ? "#fff8dc" : i === 1 ? "#f5f5f5" : "#fdf0e0",
                    }}
                  >
                    {i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"}
                  </div>
                  <div>
                    <h3
                      className="font-bold text-lg"
                      style={{ color: "#0A3D62" }}
                    >
                      {t.name}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      {t.class} · {t.board}
                    </p>
                    <p
                      className="font-semibold text-sm mt-1"
                      style={{ color: "#F39C12" }}
                    >
                      {t.rank} · Score: {t.score}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PAYMENT SECTION ── */}
      <section
        id="payment"
        className="py-20"
        style={{
          background:
            "linear-gradient(135deg, #f0f8ff 0%, #e8f4fd 50%, #fff 100%)",
        }}
      >
        <div
          ref={paymentRef}
          className="section-fade-in max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-4">
            <span
              className="inline-block px-4 py-2 rounded-full text-white text-sm font-bold mb-4"
              style={{ background: "#F39C12" }}
            >
              ⚡ Limited Seats Available – Enroll Now!
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: "#0A3D62" }}
            >
              Secure Your Child's Future Today
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Choose your plan and complete payment securely using UPI, Card, or
              Net Banking
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 mt-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-center space-y-6">
                <button
                  type="button"
                  onClick={() => openModal()}
                  className="pulse-glow-btn w-full text-white font-bold text-xl py-5 px-8 rounded-[30px] hover:scale-105 transition-transform flex items-center justify-center gap-3"
                  style={{
                    background:
                      "linear-gradient(135deg, #0A3D62 0%, #F39C12 100%)",
                  }}
                  data-ocid="payment.pay_now.button"
                >
                  🔒 💳 Pay Now &amp; Start Learning 🚀
                </button>

                <button
                  type="button"
                  className="w-full font-semibold text-base py-4 px-8 rounded-[30px] border-2 hover:bg-blue-50 transition-colors flex items-center justify-center gap-3"
                  style={{ borderColor: "#0A3D62", color: "#0A3D62" }}
                  data-ocid="payment.upi.button"
                >
                  <img
                    src="/assets/uploads/img-20260326-wa0070-019d29d5-4fc0-7657-88d9-69e40315745b-8.jpg"
                    alt="UPI"
                    className="w-8 h-8 rounded-lg object-cover"
                  />
                  Scan &amp; Pay via UPI
                </button>

                <div className="flex items-center justify-center gap-2 text-sm text-gray-600 flex-wrap">
                  <span className="flex items-center gap-1">
                    <Shield className="w-4 h-4 text-green-600" />
                    100% Secure Payment
                  </span>
                  <span className="text-gray-300">|</span>
                  <span className="flex items-center gap-1">
                    <Zap className="w-4 h-4 text-[#F39C12]" />
                    Instant Activation
                  </span>
                  <span className="text-gray-300">|</span>
                  <span className="flex items-center gap-1">
                    <GraduationCap className="w-4 h-4 text-[#0A3D62]" />
                    Trusted by Parents
                  </span>
                </div>

                <div className="flex flex-wrap justify-center gap-2">
                  {[
                    ["Safe", "bg-green-100 text-green-700"],
                    ["Fast", "bg-blue-100 text-blue-700"],
                    ["Instant", "bg-orange-100 text-orange-700"],
                  ].map(([label, cls]) => (
                    <span
                      key={label}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${cls}`}
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  {["UPI", "Visa", "MasterCard", "NetBanking"].map((m) => (
                    <span
                      key={m}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold border"
                      style={{
                        borderColor: "#0A3D62",
                        color: "#0A3D62",
                        background: "#f0f8ff",
                      }}
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <div
                  className="bg-white rounded-2xl p-6 shadow-card inline-block border-2"
                  style={{ borderColor: "#0A3D62" }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    <span
                      className="text-sm font-semibold"
                      style={{ color: "#0A3D62" }}
                    >
                      Scan to Pay — PhonePe / Any UPI
                    </span>
                  </div>
                  <img
                    src="/assets/uploads/img-20260326-wa0034-019d29d5-4eaf-742d-9611-df44f794db00-3.jpg"
                    alt="PhonePe QR Code for payment"
                    className="w-48 h-48 object-contain mx-auto"
                  />
                  <p className="text-xs text-gray-400 mt-4">
                    Scan QR with any UPI app
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section
        className="py-20"
        style={{
          background: "linear-gradient(135deg, #0A3D62 0%, #0d2f4a 100%)",
        }}
      >
        <div
          ref={ctaRef}
          className="section-fade-in max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Start Your Child's
            <span className="block" style={{ color: "#F39C12" }}>
              Success Journey Today
            </span>
          </h2>
          <p className="text-blue-200 text-lg mb-10 max-w-2xl mx-auto">
            Join 50,000+ students across India. Limited seats available — secure
            your child's future now.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={() => openModal()}
              size="lg"
              className="text-white font-bold px-10 py-4 text-lg rounded-full"
              style={{
                background: "linear-gradient(135deg, #F39C12, #e67e22)",
              }}
              data-ocid="cta.register.button"
            >
              Register Now 🚀
            </Button>
            <Button
              onClick={() =>
                document
                  .getElementById("payment")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              size="lg"
              className="font-bold px-10 py-4 text-lg rounded-full border-2 border-white text-white bg-transparent hover:bg-white/10"
              data-ocid="cta.pay.button"
            >
              Pay Now 💳
            </Button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer id="contact" className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/uploads/img-20260326-wa0021-019d29d5-4e89-75cd-97e1-ce33a3a0b64b-1.jpg"
                  alt="Logo"
                  className="h-10 w-auto object-contain rounded"
                />
                <span className="font-bold text-white text-lg">
                  My India Rank.com LLP
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-4 max-w-sm">
                India's most trusted academic ranking platform for school
                students across all boards.
              </p>
              <p className="text-gray-400 text-sm">
                📧 support@myindiarank.com
              </p>
              <p className="text-gray-400 text-sm">📞 +91 7775918918</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {[
                  ["Home", "home"],
                  ["Products", "products"],
                  ["Pricing", "pricing"],
                  ["How It Works", "how-it-works"],
                ].map(([label, id]) => (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(id)}
                      className="text-gray-400 hover:text-[#F39C12] text-sm transition-colors"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Our Plans</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Basic – ₹999/year</li>
                <li>Silver – ₹1,999/year</li>
                <li>Golden – ₹3,999/year</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} My India Rank.com LLP. All rights
            reserved. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F39C12] transition-colors"
            >
              caffeine.ai
            </a>
          </div>
        </div>
      </footer>

      {/* ── FLOATING WHATSAPP ── */}
      <a
        href="https://wa.me/917775918918"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        style={{ background: "#25D366" }}
        data-ocid="whatsapp.button"
      >
        <svg
          viewBox="0 0 24 24"
          fill="white"
          className="w-7 h-7"
          aria-label="WhatsApp"
        >
          <title>WhatsApp</title>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      <Dialog open={demoModalOpen} onOpenChange={setDemoModalOpen}>
        <DialogContent className="max-w-sm text-center">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-[#0A3D62]">
              🚀 Coming Soon!
            </DialogTitle>
          </DialogHeader>
          <p className="text-gray-600 mt-2">
            Demo test जल्द ही available होगा। अभी Register करें और सबसे पहले access
            पाएं!
          </p>
          <Button
            className="mt-4 w-full font-bold text-white"
            style={{ background: "linear-gradient(135deg,#0A3D62,#F39C12)" }}
            onClick={() => {
              setDemoModalOpen(false);
              setModalOpen(true);
            }}
          >
            Register Now 🚀
          </Button>
        </DialogContent>
      </Dialog>
      <RegistrationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialPlan={selectedPlan}
      />
    </div>
  );
}
