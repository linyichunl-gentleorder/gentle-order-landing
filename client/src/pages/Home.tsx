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

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setNewsletterLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setNewsletterLoading(false);
    setNewsletterSubmitted(true);
    setNewsletterEmail("");
    setTimeout(() => setNewsletterSubmitted(false), 3000);
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    industry: "",
    challenge: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ ...prev, industry: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (
      !formData.name ||
      !formData.email ||
      !formData.company ||
      !formData.industry ||
      !formData.challenge
    ) {
      toast.error("Please fill in all required fields");
      setIsSubmitting(false);
      return;
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitSuccess(true);
      toast.success("Thank you! We'll be in touch within 24 hours.");
      setFormData({
        name: "",
        email: "",
        company: "",
        industry: "",
        challenge: "",
      });
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Counter animation component
  const CounterAnimation = ({ end, label }: { end: number; label: string }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            let current = 0;
            const increment = end / 30;
            const timer = setInterval(() => {
              current += increment;
              if (current >= end) {
                setCount(end);
                clearInterval(timer);
              } else {
                setCount(Math.floor(current));
              }
            }, 50);
            observer.unobserve(entry.target);
          }
        },
        { threshold: 0.5 }
      );
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, [end]);

    return (
      <div ref={ref} className="text-center">
        <p className="text-lg font-display font-bold text-teal">{count}%</p>
        <p className="text-xs text-slate-medium">{label}</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav
        className={`sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border transition-all duration-300 ${
          isScrolled ? "shadow-md" : ""
        }`}
      >
        {/* Reading Progress Bar */}
        <div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-teal to-teal/60 transition-all duration-300 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-display font-bold text-slate-dark">
            Gentle Order
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#capabilities"
              className="text-sm font-accent font-medium hover:text-teal transition-colors duration-200"
            >
              Capabilities
            </a>
            <a
              href="#framework"
              className="text-sm font-accent font-medium hover:text-teal transition-colors duration-200"
            >
              Framework
            </a>
            <a
              href="#case-studies"
              className="text-sm font-accent font-medium hover:text-teal transition-colors duration-200"
            >
              Case Studies
            </a>
            <a
              href="#consultation"
              className="text-sm font-accent font-medium hover:text-teal transition-colors duration-200"
            >
              Consultation
            </a>
            <a
              href="#contact"
              className="text-sm font-accent font-medium hover:text-teal transition-colors duration-200"
            >
              Contact
            </a>
          </div>
          <div className="hidden md:block">
            <Button
              onClick={() => {
                const element = document.getElementById("consultation");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-teal hover:bg-teal/90 text-cream font-accent font-semibold transition-all duration-200 hover:shadow-lg"
            >
              Schedule Consultation
            </Button>
          </div>
          <button
            className="md:hidden p-2 hover:bg-slate-medium/10 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background/98 backdrop-blur-sm">
            <div className="container py-4 space-y-3">
              <a
                href="#capabilities"
                className="block text-sm font-accent font-medium hover:text-teal transition-colors py-2"
              >
                Capabilities
              </a>
              <a
                href="#framework"
                className="block text-sm font-accent font-medium hover:text-teal transition-colors py-2"
              >
                Framework
              </a>
              <a
                href="#case-studies"
                className="block text-sm font-accent font-medium hover:text-teal transition-colors py-2"
              >
                Case Studies
              </a>
              <a
                href="#consultation"
                className="block text-sm font-accent font-medium hover:text-teal transition-colors py-2"
              >
                Consultation
              </a>
              <a
                href="#contact"
                className="block text-sm font-accent font-medium hover:text-teal transition-colors py-2"
              >
                Contact
              </a>
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  const element = document.getElementById("consultation");
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full bg-teal hover:bg-teal/90 text-cream font-accent font-semibold"
              >
                Schedule Consultation
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url(https://d2xsxph8kpxj0f.cloudfront.net/310519663324990872/AhzcG7fVv4NsLZDkJSqqxv/gentle-order-pattern-GoyiCvhonFxYQBLj9HSLnP.webp)",
            backgroundSize: "400px 400px",
          }}
        ></div>

        <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-slate-dark leading-tight">
              Complex Ecosystems.
              <br />
              <span className="text-teal">Frictionless Order.</span>
            </h1>

            <p className="text-lg text-slate-medium max-w-lg">
              We re-architect complex workflows and enterprise systems for
              Healthcare, EdTech, and regulated B2B sectors. Delivering robust
              systemic structure through high-adoption, human-centered design
              strategy.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-teal hover:bg-teal/90 text-cream font-accent font-semibold group shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95"
              >
                Request System Audit
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-medium text-slate-dark hover:bg-slate-medium/10 font-accent font-semibold transition-all duration-200"
              >
                Learn Our Approach
              </Button>
            </div>
          </div>

          <div className="relative h-96 md:h-full">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663324990872/AhzcG7fVv4NsLZDkJSqqxv/hero-architectural-network-PFhVAktEQZiw6V8qwnuBQH.webp"
              alt="Architectural Network Visualization"
              className="w-full h-full object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            />
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-20 md:py-28 bg-slate-medium/5 border-t border-b border-border">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="space-y-3">
              <div className="inline-block px-3 py-1 bg-teal/10 rounded-full">
                <span className="text-sm font-accent font-semibold text-teal">
                  The Challenge
                </span>
              </div>
              <h2 className="text-slate-dark">
                The Friction of Fragmented Systems
              </h2>
            </div>

            <p className="text-lg text-slate-medium leading-relaxed">
              In healthcare and education, enterprise systems are notoriously
              rigid, yet internal processes remain chaotic. Forcing hard-coded
              software updates often leads to operational rejection and lost
              revenue. True transformation requires an approach that respects
              the human element while enforcing rigorous technical architecture.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="capabilities" className="py-20 md:py-28">
        <div className="container">
          <div className="space-y-4 mb-16">
            <h2 className="text-slate-dark">Our Capabilities</h2>
            <p className="text-lg text-slate-medium max-w-2xl">
              Hardcore B2B advisory for enterprises navigating complexity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Capability 1 */}
            <div className="group p-8 bg-white border border-border rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-teal/10 rounded-lg group-hover:bg-teal/20 transition-colors duration-200">
                  <Zap className="h-6 w-6 text-teal" />
                </div>
              </div>
              <h3 className="text-xl font-display font-bold text-slate-dark mb-3">
                Experience Architecture
              </h3>
              <p className="text-slate-medium">
                Designing scalable, frictionless, and human-centered
                organizational blueprints that integrate UX strategy with
                workflow redesign to drive long-term business transformation.
              </p>
            </div>

            {/* Capability 2 */}
            <div className="group p-8 bg-white border border-border rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-teal/10 rounded-lg group-hover:bg-teal/20 transition-colors duration-200">
                  <CheckCircle2 className="h-6 w-6 text-teal" />
                </div>
              </div>
              <h3 className="text-xl font-display font-bold text-slate-dark mb-3">
                Workflow Deconstruction & Alignment
              </h3>
              <p className="text-slate-medium">
                Auditing highly fragmented backend processes and regulatory
                bottlenecks to restore operational velocity.
              </p>
            </div>

            {/* Capability 3 */}
            <div className="group p-8 bg-white border border-border rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-teal/10 rounded-lg group-hover:bg-teal/20 transition-colors duration-200">
                  <ArrowRight className="h-6 w-6 text-teal" />
                </div>
              </div>
              <h3 className="text-xl font-display font-bold text-slate-dark mb-3">
                Strategic Change Optimization
              </h3>
              <p className="text-slate-medium">
                Utilizing cross-functional stakeholder workshops and mixed
                research methods to ensure seamless system migration with zero
                friction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transformation Visualization */}
      <section className="py-20 md:py-28 bg-slate-dark text-cream">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-cream">
                From Chaos to
                <br />
                <span className="text-teal-light">Systemic Order</span>
              </h2>

              <p className="text-lg text-cream/80">
                Our transformation framework moves enterprises from fragmented
                workflows to unified, high-performing systems that drive
                measurable business outcomes.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-teal-light flex-shrink-0 mt-1" />
                  <span className="text-cream/90">
                    Accelerate time-to-value with intuitive user experiences
                    that drive rapid adoption
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-teal-light flex-shrink-0 mt-1" />
                  <span className="text-cream/90">
                    Unlock 60-80% operational efficiency gains through workflow
                    optimization
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-teal-light flex-shrink-0 mt-1" />
                  <span className="text-cream/90">
                    Strategic alignment with your long-term business goals
                  </span>
                </div>
              </div>
            </div>

            <div className="relative h-96">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663324990872/AhzcG7fVv4NsLZDkJSqqxv/workflow-transformation-diagram-oMFLu3xavswTQBH78khd9V.webp"
                alt="Workflow Transformation"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section id="framework" className="py-20 md:py-28">
        <div className="container">
          <div className="space-y-4 mb-16">
            <h2 className="text-slate-dark">The Gentle Order Framework</h2>
            <p className="text-lg text-slate-medium max-w-2xl">
              A proven three-phase methodology that combines deep organizational
              insight with strategic architecture to deliver measurable business
              outcomes and sustainable adoption.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Phase 1 */}
            <div className="relative">
              <div className="absolute -top-8 left-0 w-12 h-12 bg-teal rounded-full flex items-center justify-center text-cream font-display font-bold text-lg">
                1
              </div>
              <div className="pt-12 p-8 bg-teal/5 border border-teal/20 rounded-lg hover:border-teal/40 transition-colors duration-300">
                <h3 className="text-xl font-display font-bold text-slate-dark mb-3">
                  The Diagnostic Audit
                </h3>
                <p className="text-slate-medium mb-4">
                  We uncover hidden operational friction and strategic gaps
                  through mixed-method research and stakeholder engagement,
                  identifying high-impact transformation opportunities aligned
                  with your business goals.
                </p>
                <p className="text-sm text-slate-medium/70 font-accent">
                  Duration: 2-4 weeks
                </p>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="relative">
              <div className="absolute -top-8 left-0 w-12 h-12 bg-teal rounded-full flex items-center justify-center text-cream font-display font-bold text-lg">
                2
              </div>
              <div className="pt-12 p-8 bg-teal/5 border border-teal/20 rounded-lg hover:border-teal/40 transition-colors duration-300">
                <h3 className="text-xl font-display font-bold text-slate-dark mb-3">
                  Architectural Mapping
                </h3>
                <p className="text-slate-medium mb-4">
                  We design future-state architectures that balance regulatory
                  compliance, user experience, and business efficiency—creating
                  blueprints that drive adoption and measurable value.
                </p>
                <p className="text-sm text-slate-medium/70 font-accent">
                  Duration: 4-6 weeks
                </p>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="relative">
              <div className="absolute -top-8 left-0 w-12 h-12 bg-teal rounded-full flex items-center justify-center text-cream font-display font-bold text-lg">
                3
              </div>
              <div className="pt-12 p-8 bg-teal/5 border border-teal/20 rounded-lg hover:border-teal/40 transition-colors duration-300">
                <h3 className="text-xl font-display font-bold text-slate-dark mb-3">
                  Systemic Transformation
                </h3>
                <p className="text-slate-medium mb-4">
                  We implement human-centered solutions that drive rapid
                  adoption, operational efficiency, and long-term strategic
                  value—ensuring your organization captures the full ROI of
                  transformation.
                </p>
                <p className="text-sm text-slate-medium/70 font-accent">
                  Duration: 6-12 weeks
                </p>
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
              Transformative projects across healthcare and community design
              sectors, demonstrating our commitment to creating lasting
              organizational and social impact.
            </p>
          </div>

          <div className="space-y-6">
            {/* Case Study 1: Healthcare Training & Development */}
            <div className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 bg-white">
              <div className="p-8 space-y-4">
                <div>
                  <span className="inline-block px-2 py-1 bg-teal/10 rounded text-xs font-accent font-semibold text-teal mb-3">
                    Healthcare Training & Development
                  </span>
                  <h3 className="text-2xl font-display font-bold text-slate-dark mb-2">
                    Transforming Professional Development Culture
                  </h3>
                  <p className="text-slate-medium text-sm">
                    Enhanced training effectiveness and organizational alignment
                    for healthcare learning facilitators.
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-sm font-accent font-semibold text-slate-dark mb-2">
                      The Challenge
                    </p>
                    <p className="text-slate-medium text-sm leading-relaxed">
                      A healthcare organization's training program for learning
                      facilitators lacked depth and strategic alignment. While
                      basic training covered presentation fundamentals, it
                      failed to develop critical soft skills like coaching and
                      time management. Insufficient organizational alignment
                      between departments created silos, and performance
                      evaluation systems didn't adequately measure training
                      effectiveness or career progression.
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-accent font-semibold text-slate-dark mb-2">
                      Our Approach
                    </p>
                    <p className="text-slate-medium text-sm leading-relaxed">
                      We conducted comprehensive needs analysis through
                      interviews and surveys, identifying critical skill gaps
                      and organizational barriers. We then designed and
                      implemented an "Advanced Train the Trainer" program
                      focused on professional development, created clear career
                      pathways, and established frameworks for cross-functional
                      collaboration and organizational alignment.
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-accent font-semibold text-slate-dark mb-2">
                      Impact & Value
                    </p>
                    <p className="text-slate-medium text-sm leading-relaxed">
                      Associates became significantly more positive about
                      training and professional development. The program proved
                      applicable and beneficial to their daily work. Advanced
                      soft skills training across the organization improved
                      cost-effectiveness of training delivery. New technology
                      and tools enhanced training quality and on-the-job
                      performance. Official certification programs and clear
                      career paths increased motivation and engagement. Most
                      importantly, improved communication and collaboration
                      between learning facilitators, consultants, and subject
                      matter experts strengthened the entire organizational
                      ecosystem and enhanced customer service delivery.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Case Study 2: Community-Centered Urban Design */}
            <div className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 bg-white">
              <div className="p-8 space-y-4">
                <div>
                  <span className="inline-block px-2 py-1 bg-teal/10 rounded text-xs font-accent font-semibold text-teal mb-3">
                    Community-Centered Design
                  </span>
                  <h3 className="text-2xl font-display font-bold text-slate-dark mb-2">
                    Reimagining Public Spaces Through Community Participation
                  </h3>
                  <p className="text-slate-medium text-sm">
                    Transformed urban public spaces through participatory design
                    methodology that genuinely engages communities.
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-sm font-accent font-semibold text-slate-dark mb-2">
                      The Challenge
                    </p>
                    <p className="text-slate-medium text-sm leading-relaxed">
                      Taiwan's urban public spaces lacked unified aesthetic
                      vision and suffered from fragmented governance.
                      Traditional top-down design approaches failed to reflect
                      authentic community values, needs, and identity. Multiple
                      stakeholders—government agencies, residents, merchants,
                      and designers—operated in silos without shared
                      understanding or collaborative mechanisms. Public spaces
                      felt disconnected from community life, offering limited
                      opportunities for genuine participation. The core
                      challenge was establishing a design framework that bridges
                      public and private interests while fundamentally
                      restructuring how stakeholders engage in shaping their
                      shared urban environment.
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-accent font-semibold text-slate-dark mb-2">
                      Our Approach
                    </p>
                    <p className="text-slate-medium text-sm leading-relaxed">
                      We developed a four-phase design movement framework
                      combining public-private collaboration innovation with
                      stakeholder value restructuring. Phase One (Discovery &
                      Exploration) engaged cross-sector stakeholders through
                      research, workshops, and online participation to surface
                      diverse needs and values. Phase Two (Define & Vision
                      Design) synthesized insights to establish shared aesthetic
                      principles and design standards, creating common language
                      across all stakeholders. Phase Three (Design Development)
                      translated vision into concrete interventions with
                      specific color systems, signage standards, and spatial
                      indicators. Phase Four (Implementation & Resource
                      Allocation) embedded designs into government operations
                      with clear timelines and budgets. Throughout, we
                      established urban aesthetics indicators—measurable design
                      criteria for color, form, materiality, and spatial
                      quality—ensuring consistency and executability. This
                      process fundamentally transformed stakeholder
                      relationships from passive recipients to active
                      co-creators, restructuring governance workflows and
                      decision-making authority.
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-accent font-semibold text-slate-dark mb-2">
                      Impact & Value
                    </p>
                    <p className="text-slate-medium text-sm leading-relaxed">
                      Community members transformed from passive observers to
                      active participants in shaping their public spaces. Public
                      spaces now authentically reflect community values and
                      strengthen collective identity. The participatory process
                      itself enhanced sense of belonging and social connection.
                      Public spaces experienced significantly increased
                      utilization and engagement as residents felt genuine
                      ownership. The initiative created a replicable model for
                      participatory urban design that strengthens the social
                      fabric. Most importantly, we demonstrated that when
                      communities are genuinely engaged in design decisions,
                      public spaces become vibrant platforms for cultural
                      expression, social interaction, and long-term community
                      value creation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Systems Showcase */}
      <section className="py-20 md:py-28 bg-slate-medium/5">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663324990872/AhzcG7fVv4NsLZDkJSqqxv/enterprise-systems-abstract-dgEvxrFvt9QCSLCzikEASd.webp"
                alt="Enterprise Systems Architecture"
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-slate-dark">
                Healthcare & Education
                <br />
                <span className="text-teal">System Complexity</span>
              </h2>

              <p className="text-lg text-slate-medium">
                We specialize in transforming regulated industries by combining
                strategic business alignment with intuitive user experience
                design, enabling organizations to achieve compliance, adoption,
                and measurable operational value simultaneously.
              </p>

              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-teal font-bold">•</span>
                  <span className="text-slate-medium">
                    Multi-stakeholder ecosystems with competing priorities
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal font-bold">•</span>
                  <span className="text-slate-medium">
                    Regulatory compliance across jurisdictions
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal font-bold">•</span>
                  <span className="text-slate-medium">
                    Legacy system integration with modern architectures
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal font-bold">•</span>
                  <span className="text-slate-medium">
                    Change management at organizational scale
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 md:py-28 bg-slate-dark text-cream">
        <div className="container text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-cream">
              Ready to Unlock Transformation Value?
            </h2>
            <p className="text-lg text-cream/80 max-w-2xl mx-auto">
              Discover how our human-centered approach to system architecture
              can accelerate adoption, drive operational efficiency, and deliver
              measurable business outcomes for your organization.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              className="bg-teal hover:bg-teal/90 text-slate-dark font-accent font-semibold group shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Schedule a Consultation
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-cream/30 text-cream hover:bg-cream/10 font-accent font-semibold transition-all duration-200"
            >
              Download Our Approach
            </Button>
          </div>
        </div>
      </section>

      {/* Consultation Form Section */}
      <section
        id="consultation"
        className="py-20 md:py-28 bg-gradient-to-br from-slate-dark to-slate-dark/95"
      >
        <div className="container max-w-3xl">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-cream">
                Schedule Your Transformation Consultation
              </h2>
              <p className="text-lg text-cream/80">
                Share your organizational challenges and strategic goals. Our
                team will provide a customized assessment within 24 hours,
                outlining how we can drive adoption, efficiency, and measurable
                business value.
              </p>
            </div>

            {submitSuccess ? (
              <div className="bg-teal/10 border border-teal/30 rounded-lg p-8 text-center space-y-4">
                <CheckCircle2 className="h-12 w-12 text-teal mx-auto" />
                <div>
                  <h3 className="text-xl font-display font-bold text-cream mb-2">
                    Thank You!
                  </h3>
                  <p className="text-cream/80">
                    We have received your inquiry. Our team will be in touch
                    shortly to discuss your transformation roadmap.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-6 bg-slate-dark/50 backdrop-blur-sm border border-cream/10 rounded-lg p-8"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-accent font-semibold text-cream">
                      Full Name *
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Smith"
                      className="bg-cream/10 border-cream/20 text-cream placeholder:text-cream/50 focus:border-teal focus:ring-teal/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-accent font-semibold text-cream">
                      Email Address *
                    </label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@company.com"
                      className="bg-cream/10 border-cream/20 text-cream placeholder:text-cream/50 focus:border-teal focus:ring-teal/20"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-accent font-semibold text-cream">
                      Organization *
                    </label>
                    <Input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Your Organization"
                      className="bg-cream/10 border-cream/20 text-cream placeholder:text-cream/50 focus:border-teal focus:ring-teal/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-accent font-semibold text-cream">
                      Industry *
                    </label>
                    <Select
                      value={formData.industry}
                      onValueChange={handleSelectChange}
                    >
                      <SelectTrigger className="bg-cream/10 border-cream/20 text-cream focus:border-teal focus:ring-teal/20">
                        <SelectValue placeholder="Select your industry" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-dark border-cream/20">
                        <SelectItem
                          value="healthcare"
                          className="text-cream hover:bg-teal/20"
                        >
                          Healthcare
                        </SelectItem>
                        <SelectItem
                          value="education"
                          className="text-cream hover:bg-teal/20"
                        >
                          Education
                        </SelectItem>
                        <SelectItem
                          value="saas"
                          className="text-cream hover:bg-teal/20"
                        >
                          B2B Solution
                        </SelectItem>
                        <SelectItem
                          value="fintech"
                          className="text-cream hover:bg-teal/20"
                        >
                          FinTech
                        </SelectItem>
                        <SelectItem
                          value="other"
                          className="text-cream hover:bg-teal/20"
                        >
                          Other
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-accent font-semibold text-cream">
                    Tell us about your transformation challenge *
                  </label>
                  <Textarea
                    name="challenge"
                    value={formData.challenge}
                    onChange={handleInputChange}
                    placeholder="Describe your current system challenges, operational bottlenecks, and transformation goals..."
                    className="bg-cream/10 border-cream/20 text-cream placeholder:text-cream/50 focus:border-teal focus:ring-teal/20 min-h-32 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-teal hover:bg-teal/90 text-slate-dark font-accent font-semibold py-3 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-slate-dark border-t-transparent rounded-full animate-spin mr-2" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Inquiry
                      <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Exit-Intent Modal */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-background rounded-lg shadow-2xl max-w-md w-full mx-4 p-8 space-y-6 animate-in scale-in-95 fade-in">
            {/* Close Button */}
            <button
              onClick={() => setShowExitModal(false)}
              className="absolute top-4 right-4 p-2 hover:bg-slate-medium/10 rounded-lg transition-colors"
              aria-label="Close modal"
            >
              <X className="h-5 w-5 text-slate-medium" />
            </button>

            {/* Modal Content */}
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-2xl font-display font-bold text-slate-dark">
                  Wait! 🎯
                </h3>
                <p className="text-sm text-slate-medium">
                  Before you go, grab our free whitepaper on digital
                  transformation in regulated industries.
                </p>
              </div>

              <div className="bg-teal/10 border border-teal/30 rounded-lg p-4 flex gap-3">
                <Download className="h-5 w-5 text-teal flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-accent font-semibold text-slate-dark text-sm">
                    Free Digital Transformation Whitepaper
                  </p>
                  <p className="text-xs text-slate-medium mt-1">
                    Industry-specific insights for healthcare & education
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="space-y-4">
              <Input
                type="email"
                placeholder="Your email address"
                value={exitModalEmail}
                onChange={e => setExitModalEmail(e.target.value)}
                className="bg-slate-medium/5 border-border"
              />
              <Select
                value={exitModalIndustry}
                onValueChange={setExitModalIndustry}
              >
                <SelectTrigger className="bg-slate-medium/5 border-border">
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="other">
                    Other Regulated Industry
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={() => setShowExitModal(false)}
                variant="outline"
                className="flex-1"
              >
                No thanks
              </Button>
              <Button
                onClick={handleExitModalSubmit}
                disabled={isExitModalSubmitting}
                className="flex-1 bg-teal hover:bg-teal/90 text-cream font-accent font-semibold"
              >
                {isExitModalSubmitting ? (
                  <>
                    <Zap className="h-4 w-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Get Whitepaper
                  </>
                )}
              </Button>
            </div>

            <p className="text-xs text-slate-medium text-center">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </div>
      )}

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 bg-teal hover:bg-teal/90 text-cream rounded-full p-3 shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-110 animate-in fade-in slide-in-from-bottom-4"
          aria-label="Back to top"
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}

      {/* Newsletter Section */}
      <section className="relative py-20 md:py-28 overflow-hidden border-t border-teal/20">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-dark/5 via-teal/8 to-slate-dark/10" />
        {/* Decorative circles */}
        <div className="absolute top-10 right-10 w-72 h-72 bg-teal/10 rounded-full blur-3xl opacity-40" />
        <div className="absolute bottom-0 left-20 w-96 h-96 bg-teal/5 rounded-full blur-3xl opacity-30" />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(0deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="relative container max-w-2xl">
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-slate-dark">
                Stay Ahead of Transformation Trends
              </h2>
              <p className="text-lg text-slate-medium">
                Get industry insights, best practices, and transformation
                strategies delivered to your inbox. Join 500+ leaders in
                healthcare and education driving digital change.
              </p>
            </div>

            {newsletterSubmitted ? (
              <div className="relative bg-gradient-to-br from-teal/15 to-teal/5 border border-teal/40 rounded-xl p-8 text-center space-y-4 shadow-lg backdrop-blur-sm">
                <CheckCircle2 className="h-12 w-12 text-teal mx-auto" />
                <div>
                  <h3 className="text-xl font-display font-bold text-slate-dark mb-2">
                    Welcome to Our Newsletter!
                  </h3>
                  <p className="text-slate-medium">
                    Check your email for confirmation. You'll receive our latest
                    insights and transformation strategies.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-3 group"
              >
                <Input
                  type="email"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  placeholder="your@company.com"
                  className="flex-1 bg-white/80 backdrop-blur-sm border-2 border-teal/20 text-slate-dark placeholder:text-slate-medium/50 focus:border-teal focus:ring-teal/30 rounded-lg transition-all duration-300 hover:border-teal/40 hover:bg-white"
                  required
                />
                <Button
                  type="submit"
                  disabled={newsletterLoading}
                  className="bg-gradient-to-r from-teal to-teal/80 hover:from-teal/90 hover:to-teal/70 text-slate-dark font-accent font-semibold whitespace-nowrap rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  {newsletterLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Subscribing...
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            )}

            <p className="text-sm text-slate-medium/70">
              We respect your privacy. Unsubscribe at any time. No spam, only
              actionable insights.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-dark text-cream/70 border-t border-slate-medium/30 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
              <div className="text-xl font-display font-bold text-cream">
                Gentle Order
              </div>
              <p className="text-sm text-cream/60">
                System Architecture & Strategy LLC
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-accent font-semibold text-cream">Services</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:text-teal transition-colors duration-200"
                  >
                    Experience Architecture
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-teal transition-colors duration-200"
                  >
                    Adoption Strategy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-teal transition-colors duration-200"
                  >
                    Transformation Roadmaps
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-accent font-semibold text-cream">
                Industries
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:text-teal transition-colors duration-200"
                  >
                    Healthcare
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-teal transition-colors duration-200"
                  >
                    Education
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-teal transition-colors duration-200"
                  >
                    B2B Solution
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-accent font-semibold text-cream">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="hover:text-teal transition-colors duration-200"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-teal transition-colors duration-200"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-teal transition-colors duration-200"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-medium/30 pt-8 text-center text-sm text-cream/50">
            <p>
              © 2026 Gentle Order LLC. All rights reserved. Providing
              High-Ticket Enterprise Systems Architecture, Process Optimization,
              and UX Strategy Consulting Globally.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
