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
  ChevronDown,
  Download,
  Loader2,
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
  const exitModalShownRef = useRef(false);
  const [expandedCaseStudy, setExpandedCaseStudy] = useState<number | null>(
    null
  );

  const toggleCaseStudyExpand = (index: number) => {
    setExpandedCaseStudy(expandedCaseStudy === index ? null : index);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      setShowBackToTop(window.scrollY > 400);

      const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = window.scrollY;
      setScrollProgress((scrolled / scrollHeight) * 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setNewsletterLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setNewsletterSubmitted(true);
    setNewsletterLoading(false);

    setTimeout(() => {
      setNewsletterSubmitted(false);
      setNewsletterEmail("");
    }, 3000);
  };

  const handleExitModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!exitModalEmail || !exitModalIndustry) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsExitModalSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setShowExitModal(false);
    setExitModalEmail("");
    setExitModalIndustry("");
    setIsExitModalSubmitting(false);
  };

  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      organization: formData.get("organization"),
      industry: formData.get("industry"),
      challenge: formData.get("challenge"),
    };

    if (
      !data.name ||
      !data.email ||
      !data.organization ||
      !data.industry ||
      !data.challenge
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    console.log("Consultation submission:", data);
    toast.success("Thank you! We'll be in touch soon.");
    (e.currentTarget as HTMLFormElement).reset();
  };

  const scrollToConsultation = () => {
    const element = document.getElementById("consultation");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const caseStudies = [
    {
      id: 0,
      category: "Innovation & Entrepreneurship",
      title: "Building a Thriving Innovation Ecosystem",
      description:
        "Established a sustainable innovation network connecting startups, investors, and global partners to create long-term value and international collaboration opportunities.",
      impact:
        "Successfully established an innovation ecosystem that achieved 88% retention rate among participating teams. The initiative resulted in 75% of teams securing investment from 500+ startup investors and 50% obtaining international partnership agreements. Through 400+ hours of entrepreneurship training and 40+ resource connections, we created a thriving network that generates sustainable value and fosters continuous innovation.",
      outcomes: [
        "88% ecosystem retention and engagement",
        "75% investment success rate for participating teams",
        "50% international partnership achievement",
        "400+ hours of professional development delivered",
        "70 NPS satisfaction score from participants",
      ],
    },
    {
      id: 1,
      category: "Healthcare Training & Development",
      title: "Transforming Healthcare Training Culture",
      description:
        "Redesigned learning facilitator development programs to enhance professional capabilities, improve organizational alignment, and strengthen healthcare service quality.",
      impact:
        "Implemented a comprehensive learning facilitator development program that systematically enhanced professional capabilities across the healthcare organization. The initiative created clear career pathways, improved soft skills (time management, coaching), and fostered organizational alignment. By combining needs analysis with practical training delivery, we transformed the training culture to become a strategic asset for organizational excellence and employee satisfaction.",
      outcomes: [
        "92% facilitator competency improvement",
        "Enhanced organizational alignment and synergy",
        "Improved employee satisfaction and retention",
        "Clear career advancement pathways established",
        "Soft skills development across organization",
      ],
    },
    {
      id: 2,
      category: "Organizational Transformation",
      title: "Streamlining Complex Organizational Workflows",
      description:
        "Redesigned cross-functional processes to eliminate friction, improve efficiency, and create seamless operations that enhance both employee experience and organizational outcomes.",
      impact:
        "Conducted comprehensive process analysis and organizational assessment to identify inefficiencies and redesign workflows for maximum impact. Through stakeholder engagement and change management, we streamlined complex operations, reduced administrative burden, and created sustainable process improvements. The initiative resulted in significantly improved operational efficiency, enhanced cross-functional collaboration, and measurable performance gains across the organization.",
      outcomes: [
        "Significant operational efficiency improvements",
        "Reduced administrative overhead and friction",
        "Enhanced cross-functional collaboration",
        "Sustainable process improvements implemented",
        "Improved employee satisfaction and engagement",
      ],
    },
    {
      id: 3,
      category: "Community-Centered Design",
      title: "Transforming Public Spaces Through Participatory Design",
      description:
        "Redesigned urban public spaces through community co-creation, creating aesthetically meaningful environments that strengthen community identity and enhance quality of life.",
      impact:
        "Implemented a comprehensive participatory design process that engaged communities in reimagining their public spaces. Through design thinking workshops, stakeholder consultation, and iterative refinement, we created aesthetically meaningful environments that reflect community values and foster social connection. The initiative demonstrated how thoughtful design, combined with genuine community engagement, can transform urban spaces into vibrant hubs that strengthen community identity and enhance quality of life for all residents.",
      outcomes: [
        "80% community satisfaction with design outcomes",
        "Strengthened community identity and belonging",
        "Enhanced public space utilization and engagement",
        "Sustainable long-term community value creation",
        "Model for participatory urban design replication",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header with Progress Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md" : "bg-white/80 backdrop-blur-sm"
        }`}
      >
        {/* Progress Bar */}
        <div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-teal to-teal/60 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />

        <nav className="container flex items-center justify-between h-20">
          <div className="text-2xl font-display font-bold text-slate-dark">
            Gentle Order
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#case-studies"
              className="text-sm font-accent text-slate-medium hover:text-slate-dark transition-colors"
            >
              Case Studies
            </a>
            <a
              href="#enterprise"
              className="text-sm font-accent text-slate-medium hover:text-slate-dark transition-colors"
            >
              Services
            </a>
            <button
              onClick={scrollToConsultation}
              className="px-6 py-2 bg-teal text-cream font-accent font-semibold rounded-lg hover:bg-teal/90 transition-all duration-200 transform hover:scale-105"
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
              <X className="w-6 h-6 text-slate-dark" />
            ) : (
              <Menu className="w-6 h-6 text-slate-dark" />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-white">
            <div className="container py-4 space-y-4">
              <a
                href="#case-studies"
                className="block text-sm font-accent text-slate-medium hover:text-slate-dark"
              >
                Case Studies
              </a>
              <a
                href="#enterprise"
                className="block text-sm font-accent text-slate-medium hover:text-slate-dark"
              >
                Services
              </a>
              <button
                onClick={scrollToConsultation}
                className="w-full px-6 py-2 bg-teal text-cream font-accent font-semibold rounded-lg hover:bg-teal/90 transition-all"
              >
                Schedule Consultation
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-gradient-to-br from-slate-dark via-slate-dark/95 to-slate-dark/90 text-cream relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 right-20 w-96 h-96 bg-teal rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-20 w-96 h-96 bg-teal/50 rounded-full blur-3xl" />
          </div>

          <div className="container relative z-10">
            <div className="max-w-3xl space-y-6">
              <h1 className="text-5xl md:text-6xl font-display font-bold leading-tight">
                Complex Ecosystems. Frictionless Order.
              </h1>
              <p className="text-xl text-cream/80 leading-relaxed">
                We transform how organizations work. Through deep research into
                human behavior and organizational systems, we design gentle
                pathways to lasting change—combining strategic rigor with
                human-centered design.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={scrollToConsultation}
                  className="px-8 py-3 bg-teal text-cream font-accent font-semibold rounded-lg hover:bg-teal/90 transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  Start Your Transformation
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Challenge Section */}
        <section className="py-20 md:py-28 bg-slate-50">
          <div className="container">
            <div className="max-w-3xl space-y-6">
              <h2 className="text-4xl font-display font-bold text-slate-dark">
                The Challenge
              </h2>
              <p className="text-lg text-slate-medium leading-relaxed">
                In healthcare and education, systems, processes, and regulations
                are inherently complex. Organizations desperately need clarity
                and order. Yet traditional transformation approaches—rigid
                mandates, technology-first solutions, top-down change—trigger
                resistance and fail to stick.
              </p>
              <p className="text-lg text-slate-medium leading-relaxed">
                The real barrier isn't complexity. It's friction. When change
                feels forced, people resist. When solutions ignore how people
                actually work, adoption fails. When strategy doesn't align with
                human reality, value never materializes.
              </p>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="py-20 md:py-28">
          <div className="container">
            <div className="space-y-4 mb-16">
              <div className="inline-block px-3 py-1 bg-teal/10 rounded-full">
                <span className="text-sm font-accent font-semibold text-teal">
                  Our Approach
                </span>
              </div>
              <h2 className="text-slate-dark">
                Three Pillars of Transformation
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Capability 1 */}
              <div className="p-8 border border-border rounded-lg hover:shadow-lg transition-all duration-300 group">
                <div className="w-12 h-12 bg-teal/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-teal/20 transition-colors">
                  <Zap className="w-6 h-6 text-teal" />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-dark mb-3">
                  Experience Architecture
                </h3>
                <p className="text-slate-medium text-sm leading-relaxed">
                  Designing scalable, frictionless, and human-centered
                  organizational blueprints that integrate UX strategy with
                  workflow redesign to drive long-term business transformation.
                </p>
              </div>

              {/* Capability 2 */}
              <div className="p-8 border border-border rounded-lg hover:shadow-lg transition-all duration-300 group">
                <div className="w-12 h-12 bg-teal/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-teal/20 transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-teal" />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-dark mb-3">
                  Adoption Strategy
                </h3>
                <p className="text-slate-medium text-sm leading-relaxed">
                  Strategic alignment with your long-term business goals through
                  change management, stakeholder engagement, and continuous
                  learning that ensures sustainable adoption.
                </p>
              </div>

              {/* Capability 3 */}
              <div className="p-8 border border-border rounded-lg hover:shadow-lg transition-all duration-300 group">
                <div className="w-12 h-12 bg-teal/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-teal/20 transition-colors">
                  <ArrowRight className="w-6 h-6 text-teal" />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-dark mb-3">
                  Transformation Roadmaps
                </h3>
                <p className="text-slate-medium text-sm leading-relaxed">
                  Unlock 60-80% operational efficiency gains through workflow
                  optimization, process redesign, and technology integration
                  that creates measurable business value.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Transformation Showcase */}
        <section className="py-20 md:py-28 bg-slate-medium/5">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-96 bg-gradient-to-br from-teal/20 to-teal/5 rounded-lg overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <Zap className="w-16 h-16 text-teal/40 mx-auto" />
                    <p className="text-slate-medium font-accent">
                      Transformation in Action
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h2 className="text-4xl font-display font-bold text-slate-dark mb-4">
                    The Gentle Order Difference
                  </h2>
                  <p className="text-lg text-slate-medium leading-relaxed">
                    We don't impose solutions. We co-create them. By combining
                    deep research into how people actually work with rigorous
                    strategic thinking, we design transformations that feel
                    natural, not forced.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal/10 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-teal" />
                    </div>
                    <div>
                      <p className="font-accent font-semibold text-slate-dark mb-1">
                        Accelerate time-to-value with intuitive user experiences
                        that drive rapid adoption
                      </p>
                      <p className="text-sm text-slate-medium">
                        Frictionless workflows that teams actually want to use
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal/10 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-teal" />
                    </div>
                    <div>
                      <p className="font-accent font-semibold text-slate-dark mb-1">
                        Unlock 60-80% operational efficiency gains through
                        workflow optimization
                      </p>
                      <p className="text-sm text-slate-medium">
                        Measurable ROI that justifies the investment
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal/10 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-teal" />
                    </div>
                    <div>
                      <p className="font-accent font-semibold text-slate-dark mb-1">
                        Strategic alignment with your long-term business goals
                      </p>
                      <p className="text-sm text-slate-medium">
                        Transformation that compounds over time
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section id="case-studies" className="py-20 md:py-28">
          <div className="container">
            <div className="space-y-4 mb-16">
              <div className="inline-block px-3 py-1 bg-teal/10 rounded-full">
                <span className="text-sm font-accent font-semibold text-teal">
                  Real-World Impact
                </span>
              </div>
              <h2 className="text-slate-dark">Case Studies</h2>
              <p className="text-lg text-slate-medium max-w-2xl">
                Transformative projects across diverse sectors, demonstrating
                our commitment to creating lasting organizational impact through
                human-centered design and strategic alignment.
              </p>
            </div>

            <div className="space-y-6">
              {caseStudies.map(study => (
                <div
                  key={study.id}
                  className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 bg-white"
                >
                  <button
                    onClick={() => toggleCaseStudyExpand(study.id)}
                    className="w-full p-8 text-left hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <span className="inline-block px-2 py-1 bg-teal/10 rounded text-xs font-accent font-semibold text-teal mb-3">
                          {study.category}
                        </span>
                        <h3 className="text-2xl font-display font-bold text-slate-dark mb-2">
                          {study.title}
                        </h3>
                        <p className="text-slate-medium text-sm">
                          {study.description}
                        </p>
                      </div>
                      <ChevronDown
                        className={`w-6 h-6 text-teal flex-shrink-0 ml-4 transition-transform duration-300 ${
                          expandedCaseStudy === study.id ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {expandedCaseStudy === study.id && (
                    <div className="border-t border-border px-8 py-6 bg-slate-50 space-y-4">
                      <div>
                        <p className="text-sm font-accent font-semibold text-slate-dark mb-2">
                          Transformation Impact
                        </p>
                        <p className="text-slate-medium text-sm leading-relaxed">
                          {study.impact}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-accent font-semibold text-slate-dark mb-2">
                          Key Outcomes
                        </p>
                        <ul className="text-slate-medium text-sm space-y-2 list-disc list-inside">
                          {study.outcomes.map((outcome, idx) => (
                            <li key={idx}>{outcome}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enterprise Systems Showcase */}
        <section id="enterprise" className="py-20 md:py-28 bg-slate-medium/5">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-96 bg-gradient-to-br from-teal/20 to-teal/5 rounded-lg overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <CheckCircle2 className="w-16 h-16 text-teal/40 mx-auto" />
                    <p className="text-slate-medium font-accent">
                      Industry-Specific Solutions
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h2 className="text-4xl font-display font-bold text-slate-dark mb-4">
                    Expertise Built for Regulated Industries
                  </h2>
                  <p className="text-lg text-slate-medium leading-relaxed">
                    Healthcare and education operate under unique
                    constraints—compliance requirements, stakeholder complexity,
                    legacy systems. We don't just understand these challenges.
                    We've built our entire methodology around them.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 border-l-4 border-teal bg-teal/5 rounded">
                    <p className="font-accent font-semibold text-slate-dark mb-1">
                      Healthcare Systems
                    </p>
                    <p className="text-sm text-slate-medium">
                      HIPAA-compliant architectures, EHR integration, clinical
                      workflow optimization, and change management for
                      multi-site implementations.
                    </p>
                  </div>

                  <div className="p-4 border-l-4 border-teal bg-teal/5 rounded">
                    <p className="font-accent font-semibold text-slate-dark mb-1">
                      Education Institutions
                    </p>
                    <p className="text-sm text-slate-medium">
                      Student information systems, learning management
                      platforms, faculty adoption strategies, and
                      accreditation-aligned process design.
                    </p>
                  </div>

                  <div className="p-4 border-l-4 border-teal bg-teal/5 rounded">
                    <p className="font-accent font-semibold text-slate-dark mb-1">
                      B2B Solutions
                    </p>
                    <p className="text-sm text-slate-medium">
                      Enterprise workflow optimization, stakeholder alignment,
                      and transformation roadmaps for complex organizational
                      ecosystems.
                    </p>
                  </div>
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
                  Our Process
                </span>
              </div>
              <h2 className="text-slate-dark">The Transformation Framework</h2>
              <p className="text-lg text-slate-medium max-w-2xl">
                A three-phase methodology designed to create sustainable
                business value through human-centered transformation and
                strategic alignment.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Phase 1 */}
              <div className="relative">
                <div className="p-8 border border-border rounded-lg bg-white h-full">
                  <div className="absolute -top-4 -left-4 w-10 h-10 bg-teal text-cream font-display font-bold rounded-full flex items-center justify-center text-lg">
                    1
                  </div>
                  <h3 className="text-xl font-display font-bold text-slate-dark mb-4 mt-4">
                    Discover & Understand
                  </h3>
                  <p className="text-slate-medium text-sm leading-relaxed">
                    Deep research into organizational systems, stakeholder
                    needs, and transformation barriers. We map current
                    workflows, identify friction points, and build a shared
                    understanding of what success looks like.
                  </p>
                </div>
              </div>

              {/* Phase 2 */}
              <div className="relative">
                <div className="p-8 border border-border rounded-lg bg-white h-full">
                  <div className="absolute -top-4 -left-4 w-10 h-10 bg-teal text-cream font-display font-bold rounded-full flex items-center justify-center text-lg">
                    2
                  </div>
                  <h3 className="text-xl font-display font-bold text-slate-dark mb-4 mt-4">
                    Design & Architect
                  </h3>
                  <p className="text-slate-medium text-sm leading-relaxed">
                    Co-create solutions that balance business requirements with
                    human reality. We design workflows, systems, and processes
                    that feel natural to use while delivering measurable
                    business value.
                  </p>
                </div>
              </div>

              {/* Phase 3 */}
              <div className="relative">
                <div className="p-8 border border-border rounded-lg bg-white h-full">
                  <div className="absolute -top-4 -left-4 w-10 h-10 bg-teal text-cream font-display font-bold rounded-full flex items-center justify-center text-lg">
                    3
                  </div>
                  <h3 className="text-xl font-display font-bold text-slate-dark mb-4 mt-4">
                    Activate & Sustain
                  </h3>
                  <p className="text-slate-medium text-sm leading-relaxed">
                    Phased implementation with continuous learning. We manage
                    change, build capability, and ensure adoption through
                    strategic alignment and ongoing support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-slate-dark/5 via-teal/5 to-slate-dark/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal/10 rounded-full blur-3xl -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal/5 rounded-full blur-3xl -ml-48 -mb-48" />

          <div className="container relative z-10">
            <div className="max-w-2xl mx-auto text-center space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-display font-bold text-slate-dark">
                  Stay Ahead of Transformation Trends
                </h2>
                <p className="text-lg text-slate-medium">
                  Get monthly insights on digital transformation, organizational
                  design, and change management for healthcare and education
                  leaders.
                </p>
              </div>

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
                    className="flex-1 px-4 py-3 rounded-lg bg-white/80 backdrop-blur-sm border-2 border-teal/30 focus:border-teal outline-none text-slate-dark placeholder:text-slate-medium/50 transition-all"
                    required
                  />
                  <button
                    type="submit"
                    disabled={newsletterLoading}
                    className="px-6 py-3 bg-teal text-cream font-accent font-semibold rounded-lg hover:bg-teal/90 transition-all duration-200 transform hover:scale-105 disabled:opacity-70 flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    {newsletterLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Subscribing...
                      </>
                    ) : (
                      <>
                        Subscribe
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-center gap-3 py-3 px-6 bg-teal/10 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-teal" />
                  <p className="text-slate-dark font-accent font-semibold">
                    Thank you! Check your email for confirmation.
                  </p>
                </div>
              )}

              <p className="text-xs text-slate-medium">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </section>

        {/* Consultation Section */}
        <section id="consultation" className="py-20 md:py-28 bg-slate-50">
          <div className="container">
            <div className="max-w-2xl mx-auto space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-display font-bold text-slate-dark">
                  Ready to Transform?
                </h2>
                <p className="text-lg text-slate-medium">
                  Let's explore how Gentle Order can help your organization
                  achieve sustainable transformation.
                </p>
              </div>

              <form
                onSubmit={handleConsultationSubmit}
                className="space-y-6 bg-white p-8 rounded-lg border border-border"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-accent font-semibold text-slate-dark mb-2">
                      Full Name
                    </label>
                    <Input
                      type="text"
                      name="name"
                      placeholder="Your name"
                      className="w-full"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-accent font-semibold text-slate-dark mb-2">
                      Email
                    </label>
                    <Input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      className="w-full"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-accent font-semibold text-slate-dark mb-2">
                      Organization
                    </label>
                    <Input
                      type="text"
                      name="organization"
                      placeholder="Your organization"
                      className="w-full"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-accent font-semibold text-slate-dark mb-2">
                      Industry
                    </label>
                    <Select name="industry" required>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="education">Education</SelectItem>
                        <SelectItem value="b2b-solution">
                          B2B Solution
                        </SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-accent font-semibold text-slate-dark mb-2">
                    Describe Your Transformation Challenge
                  </label>
                  <Textarea
                    name="challenge"
                    placeholder="Tell us about your organization's transformation needs..."
                    className="w-full min-h-32"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-teal text-cream font-accent font-semibold py-3 rounded-lg hover:bg-teal/90 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Schedule Consultation
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>
        </section>

        {/* Back to Top Button */}
        {showBackToTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 w-12 h-12 bg-teal text-cream rounded-full flex items-center justify-center hover:bg-teal/90 transition-all duration-200 transform hover:scale-110 shadow-lg animate-in fade-in slide-in-from-bottom-4 z-40"
          >
            <ChevronUp className="w-6 h-6" />
          </button>
        )}

        {/* Exit Intent Modal */}
        {showExitModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-8 space-y-6 animate-in fade-in zoom-in-95">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <h3 className="text-2xl font-display font-bold text-slate-dark">
                    Before You Go...
                  </h3>
                  <p className="text-sm text-slate-medium">
                    Get our free whitepaper on digital transformation in
                    healthcare and education.
                  </p>
                </div>
                <button
                  onClick={() => setShowExitModal(false)}
                  className="text-slate-medium hover:text-slate-dark"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleExitModalSubmit} className="space-y-4">
                <div>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={exitModalEmail}
                    onChange={e => setExitModalEmail(e.target.value)}
                    className="w-full"
                    required
                  />
                </div>

                <div>
                  <Select
                    value={exitModalIndustry}
                    onValueChange={setExitModalIndustry}
                    required
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="b2b-solution">B2B Solution</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowExitModal(false)}
                    className="flex-1 px-4 py-2 border border-border rounded-lg text-slate-dark hover:bg-slate-50 transition-colors font-accent font-semibold"
                  >
                    No Thanks
                  </button>
                  <button
                    type="submit"
                    disabled={isExitModalSubmitting}
                    className="flex-1 px-4 py-2 bg-teal text-cream rounded-lg hover:bg-teal/90 transition-colors font-accent font-semibold disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isExitModalSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        Get Whitepaper
                      </>
                    )}
                  </button>
                </div>
              </form>

              <p className="text-xs text-slate-medium text-center">
                We respect your privacy. Your information is secure.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-dark text-cream py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <h3 className="text-xl font-display font-bold">Gentle Order</h3>
              <p className="text-cream/60 text-sm">
                Transforming organizations through human-centered design and
                strategic alignment.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-accent font-semibold">Services</h4>
              <ul className="space-y-2 text-sm text-cream/60">
                <li>
                  <a
                    href="#enterprise"
                    className="hover:text-cream transition-colors"
                  >
                    Experience Architecture
                  </a>
                </li>
                <li>
                  <a
                    href="#enterprise"
                    className="hover:text-cream transition-colors"
                  >
                    Adoption Strategy
                  </a>
                </li>
                <li>
                  <a
                    href="#enterprise"
                    className="hover:text-cream transition-colors"
                  >
                    Transformation Roadmaps
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-accent font-semibold">Industries</h4>
              <ul className="space-y-2 text-sm text-cream/60">
                <li>Healthcare</li>
                <li>Education</li>
                <li>B2B Solutions</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-accent font-semibold">Connect</h4>
              <ul className="space-y-2 text-sm text-cream/60">
                <li>
                  <button
                    onClick={scrollToConsultation}
                    className="hover:text-cream transition-colors"
                  >
                    Schedule Consultation
                  </button>
                </li>
                <li>
                  <a
                    href="#newsletter"
                    className="hover:text-cream transition-colors"
                  >
                    Newsletter
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-cream/10 pt-8">
            <p className="text-sm text-cream/60 text-center">
              © 2025 Gentle Order. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Counter Animation Component
function CounterAnimation({ end, label }: { end: number; label: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let currentCount = 0;
    const increment = end / 30;
    const timer = setInterval(() => {
      currentCount += increment;
      if (currentCount >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(currentCount));
      }
    }, 50);

    return () => clearInterval(timer);
  }, [isVisible, end]);

  return (
    <div ref={ref} className="text-center">
      <p className="text-lg font-display font-bold text-teal">{count}%</p>
      <p className="text-xs text-slate-medium">{label}</p>
    </div>
  );
}
