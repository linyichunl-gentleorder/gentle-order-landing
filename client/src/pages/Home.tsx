import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  Menu,
  X,
  Send,
  Star,
  ChevronUp,
  Download,
  Loader2,
  ChevronDown,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";

/**
 * Gentle Order Landing Page
 * Design System: Minimalist Sophistication with Architectural Precision
 * Color Palette: Deep Slate (primary), Cream (secondary), Teal (accent)
 * Typography: Playfair Display (headlines) + Poppins (subheadings) + Inter (body)
 */

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [exitModalEmail, setExitModalEmail] = useState("");
  const [exitModalIndustry, setExitModalIndustry] = useState("");
  const [isExitModalSubmitting, setIsExitModalSubmitting] = useState(false);
  const [expandedCaseStudy, setExpandedCaseStudy] = useState<number | null>(
    null
  );
  const [consultationFormData, setConsultationFormData] = useState({
    name: "",
    email: "",
    organization: "",
    industry: "",
    challenge: "",
  });
  const [isConsultationSubmitting, setIsConsultationSubmitting] =
    useState(false);
  const [consultationSubmitted, setConsultationSubmitted] = useState(false);
  const exitModalShownRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      setShowBackToTop(window.scrollY > 400);

      // Calculate scroll progress
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = (window.scrollY / windowHeight) * 100;
      setScrollProgress(scrolled);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Exit-intent detection
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !exitModalShownRef.current && !showExitModal) {
        setShowExitModal(true);
        exitModalShownRef.current = true;
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [showExitModal]);

  const handleExitModalSubmit = async () => {
    if (!exitModalEmail || !exitModalIndustry) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsExitModalSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success("Check your email for the whitepaper download link!");
      setExitModalEmail("");
      setExitModalIndustry("");
      setShowExitModal(false);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsExitModalSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToConsultation = () => {
    const consultationSection = document.getElementById("consultation");
    if (consultationSection) {
      consultationSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) {
      toast.error("Please enter your email");
      return;
    }

    setNewsletterLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setNewsletterSubmitted(true);
      setNewsletterEmail("");
      setTimeout(() => setNewsletterSubmitted(false), 3000);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setNewsletterLoading(false);
    }
  };

  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !consultationFormData.name ||
      !consultationFormData.email ||
      !consultationFormData.organization ||
      !consultationFormData.industry ||
      !consultationFormData.challenge
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsConsultationSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setConsultationSubmitted(true);
      setConsultationFormData({
        name: "",
        email: "",
        organization: "",
        industry: "",
        challenge: "",
      });
      setTimeout(() => setConsultationSubmitted(false), 3000);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsConsultationSubmitting(false);
    }
  };

  interface CaseStudyCardProps {
    index: number;
    title: string;
    industry: string;
    metric: string;
    metricLabel: string;
    challenge: string;
    solution: string;
    outcomes: string[];
    metrics: Array<{ value: number; label: string }>;
  }

  const CaseStudyCard: React.FC<CaseStudyCardProps> = ({
    index,
    title,
    industry,
    metric,
    metricLabel,
    challenge,
    solution,
    outcomes,
    metrics,
  }) => {
    const isExpanded = expandedCaseStudy === index;

    return (
      <div className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 bg-white">
        <div className="h-40 bg-gradient-to-br from-teal/20 to-teal/5 flex items-center justify-center">
          <div className="text-center space-y-2">
            <div className="text-4xl font-display font-bold text-teal">
              {metric}
            </div>
            <p className="text-slate-medium font-accent text-sm">
              {metricLabel}
            </p>
          </div>
        </div>
        <div className="p-8 space-y-4">
          <div>
            <span className="inline-block px-2 py-1 bg-teal/10 rounded text-xs font-accent font-semibold text-teal mb-3">
              {industry}
            </span>
            <h3 className="text-xl font-display font-bold text-slate-dark mb-2">
              {title}
            </h3>
          </div>

          {!isExpanded && (
            <p className="text-slate-medium text-sm line-clamp-2">
              {challenge}
            </p>
          )}

          {isExpanded && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div>
                <p className="text-sm font-accent font-semibold text-slate-dark mb-2">
                  Challenge
                </p>
                <p className="text-slate-medium text-sm">{challenge}</p>
              </div>
              <div>
                <p className="text-sm font-accent font-semibold text-slate-dark mb-2">
                  Solution Approach
                </p>
                <p className="text-slate-medium text-sm">{solution}</p>
              </div>
              <div>
                <p className="text-sm font-accent font-semibold text-slate-dark mb-2">
                  Transformation Outcomes
                </p>
                <ul className="space-y-1">
                  {outcomes.map((outcome, i) => (
                    <li
                      key={i}
                      className="text-slate-medium text-sm flex gap-2"
                    >
                      <span className="text-teal flex-shrink-0">•</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="border-t border-border pt-4 space-y-3">
            <p className="text-xs font-accent font-semibold text-slate-dark uppercase tracking-wide">
              Key Metrics
            </p>
            <div className="grid grid-cols-3 gap-3">
              {metrics.map((m, i) => (
                <div key={i} className="text-center">
                  <p className="text-lg font-display font-bold text-teal">
                    {m.value}%
                  </p>
                  <p className="text-xs text-slate-medium">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setExpandedCaseStudy(isExpanded ? null : index)}
            className="w-full mt-4 px-4 py-2 bg-teal/10 hover:bg-teal/20 text-teal font-accent font-semibold rounded transition-colors duration-200 flex items-center justify-center gap-2"
          >
            {isExpanded ? "Show Less" : "View Full Case Study"}
            <ChevronDown
              size={16}
              className={`transition-transform duration-300 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>
    );
  };

  interface CounterAnimationProps {
    end: number;
    label: string;
  }

  const CounterAnimation: React.FC<CounterAnimationProps> = ({
    end,
    label,
  }) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      });

      if (ref.current) {
        observer.observe(ref.current);
      }

      return () => observer.disconnect();
    }, [isVisible]);

    useEffect(() => {
      if (!isVisible) return;

      let current = 0;
      const increment = end / 30;
      const interval = setInterval(() => {
        current += increment;
        if (current >= end) {
          setCount(end);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, 30);

      return () => clearInterval(interval);
    }, [isVisible, end]);

    return (
      <div ref={ref} className="text-center">
        <p className="text-lg font-display font-bold text-teal">{count}%</p>
        <p className="text-xs text-slate-medium">{label}</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
        }`}
      >
        {/* Progress bar */}
        <div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-teal to-teal/60 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-teal to-slate-dark rounded-lg flex items-center justify-center">
              <span className="text-white font-display font-bold text-lg">
                G
              </span>
            </div>
            <span className="font-display font-bold text-slate-dark hidden sm:inline">
              Gentle Order
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#capabilities"
              className="text-slate-medium hover:text-slate-dark transition-colors text-sm font-accent"
            >
              Capabilities
            </a>
            <a
              href="#case-studies"
              className="text-slate-medium hover:text-slate-dark transition-colors text-sm font-accent"
            >
              Case Studies
            </a>
            <a
              href="#consultation"
              className="text-slate-medium hover:text-slate-dark transition-colors text-sm font-accent"
            >
              Consultation
            </a>
            <button
              onClick={scrollToConsultation}
              className="px-4 py-2 bg-teal text-white rounded font-accent font-semibold text-sm hover:bg-teal/90 transition-colors"
            >
              Schedule Consultation
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? (
              <X size={24} className="text-slate-dark" />
            ) : (
              <Menu size={24} className="text-slate-dark" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-white">
            <div className="container py-4 space-y-3">
              <a
                href="#capabilities"
                className="block text-slate-medium hover:text-slate-dark transition-colors text-sm font-accent"
              >
                Capabilities
              </a>
              <a
                href="#case-studies"
                className="block text-slate-medium hover:text-slate-dark transition-colors text-sm font-accent"
              >
                Case Studies
              </a>
              <a
                href="#consultation"
                className="block text-slate-medium hover:text-slate-dark transition-colors text-sm font-accent"
              >
                Consultation
              </a>
              <button
                onClick={() => {
                  scrollToConsultation();
                  setMobileMenuOpen(false);
                }}
                className="w-full px-4 py-2 bg-teal text-white rounded font-accent font-semibold text-sm hover:bg-teal/90 transition-colors"
              >
                Schedule Consultation
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-cream opacity-50" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-teal/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-slate-dark/3 rounded-full blur-3xl" />

        <div className="container relative z-10">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-dark leading-tight">
              Complex Ecosystems.
              <br />
              <span className="text-teal">Frictionless Order.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-medium max-w-2xl leading-relaxed">
              In healthcare and education's intricate B2B world, we transform
              organizational chaos into strategic clarity through gentle,
              human-centered transformation that drives measurable business
              outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={scrollToConsultation}
                className="px-6 py-3 bg-teal text-white rounded font-accent font-semibold hover:bg-teal/90 transition-colors flex items-center justify-center gap-2"
              >
                Unlock Transformation Value
                <ArrowRight size={18} />
              </button>
              <button className="px-6 py-3 border-2 border-slate-dark text-slate-dark rounded font-accent font-semibold hover:bg-slate-dark/5 transition-colors">
                Learn Our Approach
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="capabilities" className="py-20 md:py-28 bg-slate-dark/2">
        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="inline-block px-3 py-1 bg-teal/10 rounded-full">
              <span className="text-sm font-accent font-semibold text-teal">
                Our Approach
              </span>
            </div>
            <h2 className="text-slate-dark">Service Pillars</h2>
            <p className="text-lg text-slate-medium max-w-2xl">
              Strategic capabilities designed to transform organizational
              complexity into sustainable competitive advantage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Capability 1 */}
            <div className="group border border-border rounded-lg p-8 hover:shadow-lg hover:border-teal/50 transition-all duration-300 bg-white">
              <div className="w-12 h-12 bg-teal/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-teal/20 transition-colors">
                <Zap size={24} className="text-teal" />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-dark mb-3">
                Experience Architecture
              </h3>
              <p className="text-slate-medium mb-4">
                Designing scalable, frictionless, and human-centered
                organizational blueprints that integrate UX strategy with
                workflow redesign to drive long-term business transformation.
              </p>
              <div className="space-y-2 text-sm text-slate-medium">
                <p>
                  ✓ Accelerate time-to-value with intuitive user experiences
                  that drive rapid adoption
                </p>
              </div>
            </div>

            {/* Capability 2 */}
            <div className="group border border-border rounded-lg p-8 hover:shadow-lg hover:border-teal/50 transition-all duration-300 bg-white">
              <div className="w-12 h-12 bg-teal/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-teal/20 transition-colors">
                <CheckCircle2 size={24} className="text-teal" />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-dark mb-3">
                Adoption Strategy
              </h3>
              <p className="text-slate-medium mb-4">
                Unlocking 60-80% operational efficiency gains through workflow
                optimization, stakeholder engagement, and change management that
                ensures sustainable organizational adoption.
              </p>
              <div className="space-y-2 text-sm text-slate-medium">
                <p>
                  ✓ Unlock 60-80% operational efficiency gains through workflow
                  optimization
                </p>
              </div>
            </div>

            {/* Capability 3 */}
            <div className="group border border-border rounded-lg p-8 hover:shadow-lg hover:border-teal/50 transition-all duration-300 bg-white">
              <div className="w-12 h-12 bg-teal/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-teal/20 transition-colors">
                <ArrowRight size={24} className="text-teal" />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-dark mb-3">
                Transformation Roadmaps
              </h3>
              <p className="text-slate-medium mb-4">
                Strategic alignment with your long-term business goals through
                comprehensive assessment, phased implementation, and measurable
                outcomes that drive sustainable competitive advantage.
              </p>
              <div className="space-y-2 text-sm text-slate-medium">
                <p>✓ Strategic alignment with your long-term business goals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transformation Showcase */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-slate-dark to-slate-dark/95 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-teal rounded-full blur-3xl" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl space-y-8">
            <div>
              <div className="inline-block px-3 py-1 bg-teal/20 rounded-full mb-4">
                <span className="text-sm font-accent font-semibold text-teal">
                  Business Impact
                </span>
              </div>
              <h2 className="text-white">Proven Transformation Results</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <p className="text-4xl font-display font-bold text-teal">
                  60-80%
                </p>
                <p className="text-cream">Operational efficiency gains</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-display font-bold text-teal">
                  85%+
                </p>
                <p className="text-cream">User adoption rates achieved</p>
              </div>
              <div className="space-y-2">
                <p className="text-4xl font-display font-bold text-teal">
                  6-12 mo
                </p>
                <p className="text-cream">Time to measurable ROI</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="inline-block px-3 py-1 bg-teal/10 rounded-full">
              <span className="text-sm font-accent font-semibold text-teal">
                Our Methodology
              </span>
            </div>
            <h2 className="text-slate-dark">Three-Phase Transformation</h2>
            <p className="text-lg text-slate-medium max-w-2xl">
              A proven framework for sustainable organizational change that
              balances strategic planning with practical execution.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Phase 1 */}
            <div className="relative">
              <div className="absolute -left-4 top-8 w-8 h-8 bg-teal rounded-full flex items-center justify-center text-white font-display font-bold">
                1
              </div>
              <div className="border border-border rounded-lg p-8 bg-white">
                <h3 className="text-xl font-display font-bold text-slate-dark mb-4">
                  Discovery & Assessment
                </h3>
                <p className="text-slate-medium mb-4">
                  In-depth organizational analysis combining stakeholder
                  interviews, workflow mapping, and capability assessment to
                  identify transformation opportunities and design strategic
                  roadmaps aligned with business objectives.
                </p>
                <p className="text-sm text-teal font-accent font-semibold">
                  Deliverable: Transformation Strategy & Roadmap
                </p>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="relative">
              <div className="absolute -left-4 top-8 w-8 h-8 bg-teal rounded-full flex items-center justify-center text-white font-display font-bold">
                2
              </div>
              <div className="border border-border rounded-lg p-8 bg-white">
                <h3 className="text-xl font-display font-bold text-slate-dark mb-4">
                  Design & Planning
                </h3>
                <p className="text-slate-medium mb-4">
                  Collaborative design of optimized workflows, user experiences,
                  and change management strategies. Development of training
                  curricula, communication plans, and adoption metrics to ensure
                  successful implementation and stakeholder alignment.
                </p>
                <p className="text-sm text-teal font-accent font-semibold">
                  Deliverable: Implementation Plan & Training Materials
                </p>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="relative">
              <div className="absolute -left-4 top-8 w-8 h-8 bg-teal rounded-full flex items-center justify-center text-white font-display font-bold">
                3
              </div>
              <div className="border border-border rounded-lg p-8 bg-white">
                <h3 className="text-xl font-display font-bold text-slate-dark mb-4">
                  Implementation & Optimization
                </h3>
                <p className="text-slate-medium mb-4">
                  Phased rollout with ongoing support, performance monitoring,
                  and continuous optimization. Establishment of governance
                  frameworks and sustainability mechanisms to ensure long-term
                  value realization and organizational learning.
                </p>
                <p className="text-sm text-teal font-accent font-semibold">
                  Deliverable: Sustainable Operating Model
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-20 md:py-28 bg-slate-dark/2">
        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="inline-block px-3 py-1 bg-teal/10 rounded-full">
              <span className="text-sm font-accent font-semibold text-teal">
                Real-World Impact
              </span>
            </div>
            <h2 className="text-slate-dark">Case Studies</h2>
            <p className="text-lg text-slate-medium max-w-2xl">
              Proven transformations across industries, delivering measurable
              business outcomes and sustainable organizational change.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Case Study 1: Innovation Ecosystem */}
            <CaseStudyCard
              index={0}
              title="Innovation Ecosystem Acceleration Program"
              industry="Technology & Entrepreneurship"
              metric="88%"
              metricLabel="Program Success Rate"
              challenge="A major innovation platform needed to scale its entrepreneur development program while maintaining quality and expanding international reach."
              solution="Implemented a phased transformation combining intensive talent training, strategic ecosystem partnerships, and international entrepreneurship exposure."
              outcomes={[
                "Established sustainable talent pipeline with 40+ strategic resource connections",
                "Expanded program reach from 10 domestic groups to international scale (6 international contracts)",
                "Created ecosystem showcase mechanism for increased visibility and partnership opportunities",
                "Achieved market-leading NPS of 75 through participant-centric program design",
              ]}
              metrics={[
                { value: 88, label: "Success Rate" },
                { value: 75, label: "NPS Score" },
                { value: 50, label: "International Partnerships" },
              ]}
            />

            {/* Case Study 2: Healthcare Learning & Development */}
            <CaseStudyCard
              index={1}
              title="Healthcare Learning & Development Transformation"
              industry="Healthcare Organization"
              metric="92%"
              metricLabel="Training Adoption Rate"
              challenge="A major healthcare organization's Learning Facilitators required advanced professional development with soft skills gaps and insufficient cross-functional alignment."
              solution="Conducted comprehensive needs analysis followed by Advanced Trainer Development program implementation with integrated performance evaluation system redesign."
              outcomes={[
                "Implemented Advanced Train the Trainer program with measurable soft skills development",
                "Redesigned performance evaluation system for better effectiveness assessment",
                "Reinforced collaboration and synergy across different functional units",
                "Achieved organizational goal alignment and improved customer service delivery",
              ]}
              metrics={[
                { value: 92, label: "Adoption Rate" },
                { value: 4, label: "Strategic Recommendations" },
                { value: 85, label: "Satisfaction Score" },
              ]}
            />

            {/* Case Study 3: Education Department */}
            <CaseStudyCard
              index={2}
              title="Education Department Training Program Enhancement"
              industry="Education Sector"
              metric="85%"
              metricLabel="Participant Satisfaction"
              challenge="An education department's training program lacked alignment with organizational objectives and market demands, with limited career advancement pathways."
              solution="Implemented data-driven transformation combining curriculum redesign, practical application focus, and integrated performance evaluation system."
              outcomes={[
                "Redesigned training curriculum with focus on practical, job-relevant skills",
                "Established clear career advancement pathways for program participants",
                "Integrated training with organizational strategic objectives",
                "Created sustainable evaluation framework for continuous program improvement",
              ]}
              metrics={[
                { value: 85, label: "Satisfaction Score" },
                { value: 70, label: "Skill Improvement" },
                { value: 92, label: "Adoption Rate" },
              ]}
            />

            {/* Case Study 4: Urban Design Transformation */}
            <CaseStudyCard
              index={3}
              title="Urban Public Space Design & Aesthetics Transformation"
              industry="Urban Development & Design"
              metric="80%"
              metricLabel="Community Adoption Rate"
              challenge="A major city's public spaces lacked cohesive aesthetic identity with fragmented approaches across municipalities and missed community engagement opportunities."
              solution="Developed comprehensive urban aesthetics design framework through multi-stakeholder engagement with phased implementation approach."
              outcomes={[
                "Established comprehensive urban aesthetics design principles applicable across municipalities",
                "Created implementation roadmap for sustainable public space transformation",
                "Achieved broad stakeholder alignment across government, design, and community sectors",
                "Developed scalable framework for long-term urban improvement and community engagement",
              ]}
              metrics={[
                { value: 80, label: "Community Adoption" },
                { value: 20, label: "Stakeholder Organizations" },
                { value: 78, label: "Design Framework Pages" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Enterprise Systems Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="inline-block px-3 py-1 bg-teal/10 rounded-full">
              <span className="text-sm font-accent font-semibold text-teal">
                Industry Focus
              </span>
            </div>
            <h2 className="text-slate-dark">Specialized Expertise</h2>
            <p className="text-lg text-slate-medium max-w-2xl">
              Deep domain knowledge in healthcare and education sectors,
              combining regulatory compliance with strategic business outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Healthcare */}
            <div className="border border-border rounded-lg p-8 hover:shadow-lg transition-all duration-300">
              <h3 className="text-2xl font-display font-bold text-slate-dark mb-4">
                Healthcare Systems
              </h3>
              <p className="text-slate-medium mb-6">
                EHR integration, patient data management, HIPAA compliance,
                clinical workflow optimization, and provider adoption strategies
                for health systems and insurance organizations.
              </p>
              <ul className="space-y-2 text-sm text-slate-medium">
                <li className="flex gap-2">
                  <span className="text-teal">✓</span>
                  <span>HIPAA-compliant data architecture</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-teal">✓</span>
                  <span>Clinical workflow redesign</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-teal">✓</span>
                  <span>Provider adoption programs</span>
                </li>
              </ul>
            </div>

            {/* Education */}
            <div className="border border-border rounded-lg p-8 hover:shadow-lg transition-all duration-300">
              <h3 className="text-2xl font-display font-bold text-slate-dark mb-4">
                Education Systems
              </h3>
              <p className="text-slate-medium mb-6">
                Student Information System modernization, faculty engagement,
                FERPA compliance, learning analytics, and multi-campus
                coordination for universities and education departments.
              </p>
              <ul className="space-y-2 text-sm text-slate-medium">
                <li className="flex gap-2">
                  <span className="text-teal">✓</span>
                  <span>SIS modernization & integration</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-teal">✓</span>
                  <span>Faculty & staff adoption</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-teal">✓</span>
                  <span>FERPA compliance frameworks</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal/10 via-transparent to-slate-dark/5" />
        <div className="absolute top-10 right-20 w-64 h-64 bg-teal/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-slate-dark/5 rounded-full blur-3xl" />

        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-dark mb-4">
              Stay Ahead of Transformation Trends
            </h2>
            <p className="text-lg text-slate-medium mb-6">
              Subscribe to our monthly insights on digital transformation,
              change management, and industry-specific strategies for healthcare
              and education leaders.
            </p>

            {!newsletterSubmitted ? (
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  className="flex-1 px-4 py-3 bg-white/80 backdrop-blur border-2 border-teal/30 rounded font-accent focus:outline-none focus:border-teal transition-colors"
                />
                <button
                  type="submit"
                  disabled={newsletterLoading}
                  className="px-6 py-3 bg-teal text-white rounded font-accent font-semibold hover:bg-teal/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {newsletterLoading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Subscribing...
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="p-4 bg-teal/10 border border-teal/30 rounded flex items-center gap-3 animate-in fade-in">
                <CheckCircle2 size={24} className="text-teal flex-shrink-0" />
                <p className="text-teal font-accent font-semibold">
                  Thank you for subscribing! Check your email for confirmation.
                </p>
              </div>
            )}

            <p className="text-xs text-slate-medium mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      {/* Consultation Section */}
      <section id="consultation" className="py-20 md:py-28 bg-slate-dark/2">
        <div className="container">
          <div className="max-w-3xl">
            <div className="space-y-4 mb-12">
              <div className="inline-block px-3 py-1 bg-teal/10 rounded-full">
                <span className="text-sm font-accent font-semibold text-teal">
                  Get Started
                </span>
              </div>
              <h2 className="text-slate-dark">Schedule Your Consultation</h2>
              <p className="text-lg text-slate-medium">
                Share your transformation challenges and goals. Our team will
                conduct a brief assessment and provide strategic recommendations
                tailored to your organization's unique context.
              </p>
            </div>

            {!consultationSubmitted ? (
              <form
                onSubmit={handleConsultationSubmit}
                className="space-y-6 bg-white p-8 rounded-lg border border-border"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-accent font-semibold text-slate-dark mb-2">
                      Full Name *
                    </label>
                    <Input
                      type="text"
                      placeholder="Your name"
                      value={consultationFormData.name}
                      onChange={e =>
                        setConsultationFormData({
                          ...consultationFormData,
                          name: e.target.value,
                        })
                      }
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-accent font-semibold text-slate-dark mb-2">
                      Email *
                    </label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={consultationFormData.email}
                      onChange={e =>
                        setConsultationFormData({
                          ...consultationFormData,
                          email: e.target.value,
                        })
                      }
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-accent font-semibold text-slate-dark mb-2">
                      Organization *
                    </label>
                    <Input
                      type="text"
                      placeholder="Organization name"
                      value={consultationFormData.organization}
                      onChange={e =>
                        setConsultationFormData({
                          ...consultationFormData,
                          organization: e.target.value,
                        })
                      }
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-accent font-semibold text-slate-dark mb-2">
                      Industry *
                    </label>
                    <Select
                      value={consultationFormData.industry}
                      onValueChange={value =>
                        setConsultationFormData({
                          ...consultationFormData,
                          industry: value,
                        })
                      }
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Healthcare">Healthcare</SelectItem>
                        <SelectItem value="Education">Education</SelectItem>
                        <SelectItem value="B2B Solution">
                          B2B Solution
                        </SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-accent font-semibold text-slate-dark mb-2">
                    Describe Your Transformation Challenge *
                  </label>
                  <Textarea
                    placeholder="Tell us about your current challenges, goals, and timeline..."
                    value={consultationFormData.challenge}
                    onChange={e =>
                      setConsultationFormData({
                        ...consultationFormData,
                        challenge: e.target.value,
                      })
                    }
                    className="w-full min-h-32"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isConsultationSubmitting}
                  className="w-full px-6 py-3 bg-teal text-white rounded font-accent font-semibold hover:bg-teal/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isConsultationSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Schedule Consultation
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="p-8 bg-teal/10 border border-teal/30 rounded-lg text-center space-y-4 animate-in fade-in">
                <div className="flex justify-center">
                  <CheckCircle2 size={48} className="text-teal" />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-dark">
                  Thank You!
                </h3>
                <p className="text-slate-medium">
                  We've received your consultation request. Our team will reach
                  out within 24 hours to schedule your transformation
                  assessment.
                </p>
                <p className="text-sm text-slate-medium">
                  Check your email at{" "}
                  <strong>{consultationFormData.email}</strong>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-dark text-cream py-12 md:py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-teal rounded-lg flex items-center justify-center">
                  <span className="text-white font-display font-bold">G</span>
                </div>
                <span className="font-display font-bold">Gentle Order</span>
              </div>
              <p className="text-cream/70 text-sm">
                Transforming organizational complexity into strategic clarity.
              </p>
            </div>

            <div>
              <h4 className="font-accent font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-cream/70">
                <li>
                  <a href="#" className="hover:text-cream transition-colors">
                    Experience Architecture
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cream transition-colors">
                    Adoption Strategy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cream transition-colors">
                    Transformation Roadmaps
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-accent font-semibold mb-4">Industries</h4>
              <ul className="space-y-2 text-sm text-cream/70">
                <li>
                  <a href="#" className="hover:text-cream transition-colors">
                    Healthcare
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cream transition-colors">
                    Education
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cream transition-colors">
                    B2B Solutions
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-accent font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-cream/70">
                <li>
                  <a href="#" className="hover:text-cream transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cream transition-colors">
                    Email
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cream transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-cream/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-cream/70">
            <p>© 2026 Gentle Order. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-cream transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-cream transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-teal text-white rounded-full flex items-center justify-center hover:bg-teal/90 hover:scale-110 transition-all duration-300 shadow-lg animate-in fade-in slide-in-from-bottom-4"
        >
          <ChevronUp size={24} />
        </button>
      )}

      {/* Exit Intent Modal */}
      {showExitModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-lg max-w-md w-full p-8 space-y-6 animate-in fade-in scale-in">
            <div className="flex justify-between items-start">
              <h3 className="text-2xl font-display font-bold text-slate-dark">
                Don't Leave Yet!
              </h3>
              <button
                onClick={() => setShowExitModal(false)}
                className="text-slate-medium hover:text-slate-dark"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-slate-medium">
                Get our free whitepaper on digital transformation strategies for
                healthcare and education organizations.
              </p>
              <p className="text-sm text-slate-medium/70">
                Includes case studies, implementation roadmaps, and ROI
                frameworks.
              </p>
            </div>

            <div className="space-y-4">
              <Input
                type="email"
                placeholder="Your email"
                value={exitModalEmail}
                onChange={e => setExitModalEmail(e.target.value)}
              />
              <Select
                value={exitModalIndustry}
                onValueChange={setExitModalIndustry}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Healthcare">Healthcare</SelectItem>
                  <SelectItem value="Education">Education</SelectItem>
                  <SelectItem value="B2B Solution">B2B Solution</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowExitModal(false)}
                className="flex-1 px-4 py-2 border border-border rounded font-accent font-semibold hover:bg-slate-dark/5 transition-colors"
              >
                No thanks
              </button>
              <button
                onClick={handleExitModalSubmit}
                disabled={isExitModalSubmitting}
                className="flex-1 px-4 py-2 bg-teal text-white rounded font-accent font-semibold hover:bg-teal/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isExitModalSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    Get Whitepaper
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-slate-medium/70 text-center">
              We respect your privacy. Your email will not be shared.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
