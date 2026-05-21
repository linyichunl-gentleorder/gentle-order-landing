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
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
  ChevronDown,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";

/**
 * Gentle Order Landing Page
 * Design System: Minimalist Sophistication with Architectural Precision
 * Color: Deep Slate (#1e3a5f), Teal (#2d9b8a), Cream (#f5f1e8)
 * Typography: Playfair Display (headlines) + Poppins (subheadings) + Inter (body)
 */

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [exitModalEmail, setExitModalEmail] = useState("");
  const [exitModalIndustry, setExitModalIndustry] = useState("");
  const [isExitModalSubmitting, setIsExitModalSubmitting] = useState(false);
  const [exitModalSuccess, setExitModalSuccess] = useState(false);
  const [faqSearchQuery, setFaqSearchQuery] = useState("");
  const exitModalShownRef = useRef(false);
  const exitModalSuccessTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // FAQ data
  const faqItems = [
    {
      question: "How long does a typical digital transformation project take?",
      answer:
        "Project timelines vary based on complexity and scope. Most healthcare and education transformations take 6-18 months from discovery to full implementation. We break work into phases so you see value early and can adjust based on learnings.",
      keywords: ["timeline", "duration", "project", "months", "phases"],
    },
    {
      question:
        "How do you ensure high user adoption in regulated environments?",
      answer:
        "Adoption is built in from day one. We involve end-users (clinicians, faculty, staff) in design workshops, provide comprehensive training, and monitor adoption metrics throughout rollout. Our change management approach respects organizational culture and addresses resistance proactively.",
      keywords: [
        "adoption",
        "user",
        "training",
        "change management",
        "engagement",
      ],
    },
    {
      question: "What about compliance and regulatory requirements?",
      answer:
        "Compliance is non-negotiable. We map all relevant regulations (HIPAA, FERPA, state education laws, etc.) into system architecture from the start. Our solutions are designed to be audit-ready and maintain compliance through ongoing monitoring and updates.",
      keywords: ["compliance", "HIPAA", "FERPA", "regulatory", "audit", "laws"],
    },
    {
      question: "Can you work with our existing systems and vendors?",
      answer:
        "Yes. We specialize in integrating with existing EHR, SIS, and enterprise systems. Rather than rip-and-replace, we design data layers and APIs that unify fragmented systems while preserving your existing vendor relationships.",
      keywords: [
        "integration",
        "existing systems",
        "EHR",
        "SIS",
        "vendors",
        "legacy",
      ],
    },
    {
      question: "How do you measure the success of a transformation?",
      answer:
        "We establish success metrics upfront—efficiency gains, adoption rates, compliance improvements, cost savings, etc. We track these throughout implementation and provide regular dashboards so you see ROI in real-time.",
      keywords: [
        "metrics",
        "ROI",
        "success",
        "measurement",
        "dashboard",
        "KPI",
      ],
    },
    {
      question:
        "What happens after implementation? Do you provide ongoing support?",
      answer:
        "Implementation is just the beginning. We provide post-launch support, training reinforcement, and optimization based on real-world usage. Many clients engage us for ongoing strategy and continuous improvement.",
      keywords: [
        "support",
        "post-launch",
        "ongoing",
        "maintenance",
        "optimization",
      ],
    },
  ];

  // Filter FAQ items based on search query
  const filteredFaqItems = faqItems.filter(item => {
    const query = faqSearchQuery.toLowerCase();
    return (
      item.question.toLowerCase().includes(query) ||
      item.answer.toLowerCase().includes(query) ||
      item.keywords.some(keyword => keyword.includes(query))
    );
  });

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
      setExitModalSuccess(true);

      if (exitModalSuccessTimeoutRef.current) {
        clearTimeout(exitModalSuccessTimeoutRef.current);
      }
      exitModalSuccessTimeoutRef.current = setTimeout(() => {
        setShowExitModal(false);
        setExitModalSuccess(false);
        setExitModalEmail("");
        setExitModalIndustry("");
      }, 3000);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      setIsExitModalSubmitting(false);
    }
  };

  useEffect(() => {
    return () => {
      if (exitModalSuccessTimeoutRef.current) {
        clearTimeout(exitModalSuccessTimeoutRef.current);
      }
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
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

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        industry: "",
        challenge: "",
      });
      toast.success("Thank you! We'll be in touch soon.");

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 3000);
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav
        className={`sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border transition-all duration-300 ${
          isScrolled ? "shadow-md" : ""
        }`}
      >
        {/* Progress Bar */}
        <div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-teal to-teal/60 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="container flex items-center justify-between h-16">
          {/* Logo */}
          <div className="text-xl font-display font-bold text-slate-dark">
            Gentle Order
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#capabilities"
              className="text-sm font-accent text-slate-medium hover:text-slate-dark transition-colors"
            >
              Capabilities
            </a>
            <a
              href="#framework"
              className="text-sm font-accent text-slate-medium hover:text-slate-dark transition-colors"
            >
              Framework
            </a>
            <a
              href="#case-studies"
              className="text-sm font-accent text-slate-medium hover:text-slate-dark transition-colors"
            >
              Case Studies
            </a>
            <a
              href="#consultation"
              className="text-sm font-accent text-slate-medium hover:text-slate-dark transition-colors"
            >
              Consultation
            </a>
            <a
              href="#contact"
              className="text-sm font-accent text-slate-medium hover:text-slate-dark transition-colors"
            >
              Contact
            </a>
            <Button
              onClick={() => {
                const element = document.getElementById("consultation");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-teal hover:bg-teal/90 text-cream font-accent font-semibold"
            >
              Schedule Consultation
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-sm">
            <div className="container py-4 space-y-3">
              <a
                href="#capabilities"
                className="block text-sm font-accent text-slate-medium hover:text-slate-dark transition-colors"
              >
                Capabilities
              </a>
              <a
                href="#framework"
                className="block text-sm font-accent text-slate-medium hover:text-slate-dark transition-colors"
              >
                Framework
              </a>
              <a
                href="#case-studies"
                className="block text-sm font-accent text-slate-medium hover:text-slate-dark transition-colors"
              >
                Case Studies
              </a>
              <a
                href="#consultation"
                className="block text-sm font-accent text-slate-medium hover:text-slate-dark transition-colors"
              >
                Consultation
              </a>
              <a
                href="#contact"
                className="block text-sm font-accent text-slate-medium hover:text-slate-dark transition-colors"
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
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-10 w-72 h-72 bg-teal rounded-full mix-blend-multiply filter blur-3xl" />
          <div className="absolute bottom-20 left-10 w-72 h-72 bg-slate-dark rounded-full mix-blend-multiply filter blur-3xl" />
        </div>

        <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-display font-bold text-slate-dark leading-tight">
                Complex Ecosystems. Frictionless Order.
              </h1>
              <p className="text-lg text-slate-medium max-w-lg">
                We re-architect complex workflows and enterprise systems for
                Healthcare, EdTech, and regulated B2B sectors. Delivering robust
                systemic structure through high-adoption, human-centered design
                strategy.
              </p>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => {
                  const element = document.getElementById("consultation");
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-teal hover:bg-teal/90 text-cream font-accent font-semibold"
              >
                Request System Audit <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="border-slate-medium text-slate-dark hover:bg-slate-medium/5"
              >
                Learn Our Approach
              </Button>
            </div>
          </div>

          <div className="relative h-96 md:h-full">
            <img
              src="https://cdn.manus.ai/manus-webdev/hero-architectural-network.png"
              alt="Architectural Network Visualization"
              className="w-full h-full object-cover rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-20 md:py-32 bg-slate-dark text-cream">
        <div className="container space-y-12">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold">
              The Challenge
            </h2>
            <p className="text-lg text-cream/80">
              In regulated industries like healthcare and education, systems and
              processes are inherently complex. Compliance requirements,
              stakeholder diversity, and legacy infrastructure create friction
              at every step. Yet most transformation efforts fail because they
              impose hard solutions onto soft human problems—triggering
              resistance, adoption gaps, and ultimately, failed implementations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🔗",
                title: "Fragmented Systems",
                desc: "Disconnected tools, data silos, and manual handoffs create inefficiency and compliance risk.",
              },
              {
                icon: "👥",
                title: "Stakeholder Friction",
                desc: "Competing priorities across clinical, administrative, and technical teams block alignment.",
              },
              {
                icon: "⚖️",
                title: "Regulatory Complexity",
                desc: "Compliance requirements evolve faster than systems can adapt, creating perpetual risk.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-cream/10 border border-cream/20 rounded-lg p-6 space-y-3 hover:bg-cream/15 transition-colors"
              >
                <div className="text-3xl">{item.icon}</div>
                <h3 className="text-lg font-accent font-semibold">
                  {item.title}
                </h3>
                <p className="text-sm text-cream/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="capabilities" className="py-20 md:py-32">
        <div className="container space-y-16">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-dark">
              Our Capabilities
            </h2>
            <p className="text-lg text-slate-medium max-w-2xl">
              We combine deep domain expertise with human-centered design to
              build systems that stick.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="h-8 w-8" />,
                title: "Workflow Architecture",
                desc: "Map, redesign, and digitize complex multi-stakeholder workflows with minimal friction.",
                features: [
                  "Process mapping & optimization",
                  "Stakeholder alignment workshops",
                  "Digital workflow design",
                ],
              },
              {
                icon: <CheckCircle2 className="h-8 w-8" />,
                title: "Systems Integration",
                desc: "Unify fragmented systems into coherent, compliant data architectures.",
                features: [
                  "Data layer architecture",
                  "API & integration strategy",
                  "Compliance mapping",
                ],
              },
              {
                icon: <ArrowRight className="h-8 w-8" />,
                title: "Change Strategy",
                desc: "Design adoption-first implementations that respect organizational culture.",
                features: [
                  "Change management planning",
                  "User training & enablement",
                  "Adoption metrics & monitoring",
                ],
              },
            ].map((cap, i) => (
              <div
                key={i}
                className="group bg-background border border-border rounded-lg p-8 space-y-4 hover:shadow-lg hover:border-teal/50 transition-all duration-300"
              >
                <div className="text-teal group-hover:scale-110 transition-transform duration-300">
                  {cap.icon}
                </div>
                <h3 className="text-xl font-accent font-semibold text-slate-dark">
                  {cap.title}
                </h3>
                <p className="text-slate-medium">{cap.desc}</p>
                <ul className="space-y-2 pt-4 border-t border-border">
                  {cap.features.map((feature, j) => (
                    <li
                      key={j}
                      className="text-sm text-slate-medium flex gap-2"
                    >
                      <span className="text-teal">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section id="framework" className="py-20 md:py-32 bg-slate-dark/5">
        <div className="container space-y-16">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-dark">
              Our Methodology
            </h2>
            <p className="text-lg text-slate-medium max-w-2xl">
              A three-phase approach to building gentle, durable order.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                phase: "01",
                title: "Understand",
                desc: "Deep stakeholder research and workflow mapping to uncover real friction points.",
                color: "from-teal to-teal/60",
              },
              {
                phase: "02",
                title: "Design",
                desc: "Co-create solutions with stakeholders, balancing compliance, usability, and adoption.",
                color: "from-slate-dark to-slate-dark/60",
              },
              {
                phase: "03",
                title: "Implement",
                desc: "Phased rollout with continuous feedback, training, and adoption monitoring.",
                color: "from-cream to-cream/60",
              },
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-lg opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />
                <div className="relative bg-background border border-border rounded-lg p-8 space-y-4 h-full">
                  <div className="text-5xl font-display font-bold text-slate-medium/20">
                    {item.phase}
                  </div>
                  <h3 className="text-2xl font-accent font-semibold text-slate-dark">
                    {item.title}
                  </h3>
                  <p className="text-slate-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-20 md:py-32">
        <div className="container space-y-16">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-dark">
              Case Studies
            </h2>
            <p className="text-lg text-slate-medium max-w-2xl">
              Real transformations in healthcare and education.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Healthcare Case Study */}
            <div className="bg-background border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-teal/20 to-teal/5 flex items-center justify-center">
                <img
                  src="https://cdn.manus.ai/manus-webdev/enterprise-systems-abstract.png"
                  alt="Healthcare Transformation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-accent font-semibold text-slate-dark mb-2">
                    Healthcare: Patient Data Integration
                  </h3>
                  <p className="text-slate-medium">
                    A 500-bed hospital system unified fragmented EHR data across
                    clinical, billing, and administrative systems.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-medium font-accent mb-2">
                      Challenge
                    </p>
                    <p className="text-sm text-slate-dark">
                      Clinicians spent 2+ hours daily reconciling patient data
                      across 7 disconnected systems, creating compliance risk
                      and care delays.
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-medium font-accent mb-2">
                      Solution
                    </p>
                    <p className="text-sm text-slate-dark">
                      Built unified data layer with stakeholder-designed
                      workflows, phased rollout across departments.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div className="space-y-1">
                    <div className="text-3xl font-display font-bold text-teal">
                      <CounterAnimation targetValue={68} />%
                    </div>
                    <p className="text-xs text-slate-medium">
                      Operational Efficiency
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="text-3xl font-display font-bold text-teal">
                      <CounterAnimation targetValue={92} />%
                    </div>
                    <p className="text-xs text-slate-medium">Data Accuracy</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Education Case Study */}
            <div className="bg-background border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-slate-dark/20 to-slate-dark/5 flex items-center justify-center">
                <img
                  src="https://cdn.manus.ai/manus-webdev/workflow-transformation-diagram.png"
                  alt="Education Transformation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-accent font-semibold text-slate-dark mb-2">
                    Education: SIS Modernization
                  </h3>
                  <p className="text-slate-medium">
                    A university modernized its 20-year-old student information
                    system with human-centered design.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-medium font-accent mb-2">
                      Challenge
                    </p>
                    <p className="text-sm text-slate-dark">
                      Legacy system created friction for students, faculty, and
                      staff. Previous modernization attempts failed due to poor
                      adoption.
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-medium font-accent mb-2">
                      Solution
                    </p>
                    <p className="text-sm text-slate-dark">
                      Co-designed with end-users, delivered phased rollout with
                      embedded training and feedback loops.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div className="space-y-1">
                    <div className="text-3xl font-display font-bold text-teal">
                      <CounterAnimation targetValue={85} />%
                    </div>
                    <p className="text-xs text-slate-medium">User Adoption</p>
                  </div>
                  <div className="space-y-1">
                    <div className="text-3xl font-display font-bold text-teal">
                      <CounterAnimation targetValue={99} />.
                      <span className="text-lg">2</span>%
                    </div>
                    <p className="text-xs text-slate-medium">Data Accuracy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-slate-dark/5">
        <div className="container space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-dark">
              Trusted by Industry Leaders
            </h2>
            <p className="text-lg text-slate-medium max-w-2xl">
              Healthcare and education executives share their transformation
              journeys.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "Dr. Sarah Chen",
                title: "Chief Medical Information Officer",
                company: "Regional Health System",
                quote:
                  "Gentle Order didn't just build a system—they transformed how our teams think about data and workflow. The adoption rate exceeded our expectations.",
                stars: 5,
              },
              {
                name: "Prof. James Mitchell",
                title: "Provost",
                company: "University of Innovation",
                quote:
                  "Their human-centered approach was refreshing. Students, faculty, and staff all embraced the new system because they felt heard in the design process.",
                stars: 5,
              },
              {
                name: "Maria Rodriguez",
                title: "VP of Operations",
                company: "EdTech Solutions",
                quote:
                  "The phased implementation strategy minimized disruption while maximizing impact. Our operational costs dropped 40% in the first year.",
                stars: 5,
              },
              {
                name: "Dr. Michael Park",
                title: "Chief Information Officer",
                company: "Healthcare Network",
                quote:
                  "Their expertise in regulated industries is unmatched. They understood our compliance needs without compromising user experience.",
                stars: 5,
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="bg-background border border-border rounded-lg p-8 space-y-4"
              >
                <div className="flex gap-1">
                  {Array(testimonial.stars)
                    .fill(0)
                    .map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-teal text-teal" />
                    ))}
                </div>
                <p className="text-slate-dark italic">"{testimonial.quote}"</p>
                <div className="pt-4 border-t border-border">
                  <p className="font-accent font-semibold text-slate-dark">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-slate-medium">
                    {testimonial.title}
                  </p>
                  <p className="text-sm text-slate-medium">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32">
        <div className="container space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-dark">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-slate-medium max-w-2xl">
              Common questions about digital transformation in healthcare and
              education.
            </p>
          </div>

          <div className="max-w-3xl space-y-6">
            {/* Search Input */}
            <div className="relative">
              <Input
                type="text"
                placeholder="Search FAQs... (e.g., adoption, compliance, timeline)"
                value={faqSearchQuery}
                onChange={e => setFaqSearchQuery(e.target.value)}
                className="pl-10 bg-slate-medium/5 border-border"
              />
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-medium"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Results Count */}
            {faqSearchQuery && (
              <p className="text-sm text-slate-medium font-accent">
                Found {filteredFaqItems.length} of {faqItems.length} questions
              </p>
            )}

            {/* FAQ Items */}
            <div className="space-y-3">
              {filteredFaqItems.length > 0 ? (
                filteredFaqItems.map((item, i) => (
                  <FAQItem
                    key={i}
                    question={item.question}
                    answer={item.answer}
                  />
                ))
              ) : (
                <div className="text-center py-12 bg-slate-medium/5 rounded-lg">
                  <p className="text-slate-medium font-accent">
                    No questions found matching "{faqSearchQuery}"
                  </p>
                  <p className="text-sm text-slate-medium mt-2">
                    Try searching for: adoption, compliance, timeline, support,
                    or integration
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Systems Section */}
      <section className="py-20 md:py-32 bg-slate-dark text-cream">
        <div className="container space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold">
              Built for Regulated Industries
            </h2>
            <p className="text-lg text-cream/80 max-w-2xl">
              Deep expertise in healthcare, education, and other sectors where
              compliance, complexity, and human factors matter most.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: "🏥",
                title: "Healthcare",
                desc: "EHR integration, HIPAA compliance, clinical workflow optimization.",
              },
              {
                icon: "🎓",
                title: "Education",
                desc: "SIS modernization, student experience design, institutional integration.",
              },
              {
                icon: "⚖️",
                title: "Regulated B2B",
                desc: "Compliance-first architecture, audit-ready systems, governance frameworks.",
              },
              {
                icon: "🔐",
                title: "Data & Security",
                desc: "Privacy-by-design, encryption strategies, regulatory alignment.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-cream/10 border border-cream/20 rounded-lg p-6 space-y-3 hover:bg-cream/15 transition-colors"
              >
                <div className="text-3xl">{item.icon}</div>
                <h3 className="text-lg font-accent font-semibold">
                  {item.title}
                </h3>
                <p className="text-sm text-cream/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-dark">
              Ready to Build Order?
            </h2>
            <p className="text-lg text-slate-medium max-w-2xl mx-auto">
              Let's explore how we can transform your complex systems into
              frictionless, compliant, human-centered solutions.
            </p>
          </div>

          <Button
            onClick={() => {
              const element = document.getElementById("consultation");
              element?.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-teal hover:bg-teal/90 text-cream font-accent font-semibold text-lg px-8 py-6"
          >
            Schedule a Consultation <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Consultation Form Section */}
      <section id="consultation" className="py-20 md:py-32 bg-slate-dark/5">
        <div className="container max-w-2xl">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-display font-bold text-slate-dark">
                Book a Consultation
              </h2>
              <p className="text-lg text-slate-medium">
                Tell us about your transformation needs. We'll discuss your
                challenges and explore how we can help.
              </p>
            </div>

            {submitSuccess ? (
              <div className="bg-background border border-teal/30 rounded-lg p-12 space-y-6 text-center">
                <div className="flex justify-center">
                  <div className="relative w-20 h-20">
                    <div className="absolute inset-0 bg-teal/20 rounded-full animate-pulse" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-teal rounded-full flex items-center justify-center animate-in scale-in-95">
                        <svg
                          className="w-8 h-8 text-cream"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-display font-bold text-slate-dark">
                    Thank You! ✨
                  </h3>
                  <p className="text-slate-medium">
                    We've received your consultation request. Our team will
                    reach out within 24 hours to schedule your call.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                  />
                  <Input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    type="text"
                    name="company"
                    placeholder="Organization Name"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                  />
                  <Select
                    value={formData.industry}
                    onValueChange={handleSelectChange}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="b2b">Regulated B2B</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Textarea
                  name="challenge"
                  placeholder="Describe your transformation challenge..."
                  value={formData.challenge}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                  className="min-h-32"
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-teal hover:bg-teal/90 text-cream font-accent font-semibold py-6"
                >
                  {isSubmitting ? (
                    <>
                      <Zap className="h-4 w-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Request Consultation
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
            {!exitModalSuccess && (
              <button
                onClick={() => setShowExitModal(false)}
                className="absolute top-4 right-4 p-2 hover:bg-slate-medium/10 rounded-lg transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5 text-slate-medium" />
              </button>
            )}

            {/* Success Screen */}
            {exitModalSuccess ? (
              <div className="space-y-6 text-center py-4">
                <div className="flex justify-center">
                  <div className="relative w-20 h-20">
                    <div className="absolute inset-0 bg-teal/20 rounded-full animate-pulse" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-teal rounded-full flex items-center justify-center animate-in scale-in-95">
                        <svg
                          className="w-8 h-8 text-cream"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-display font-bold text-slate-dark">
                    Success! ✨
                  </h3>
                  <p className="text-sm text-slate-medium">
                    Check your email for the whitepaper download link. It should
                    arrive in the next few minutes.
                  </p>
                </div>

                <div className="bg-teal/10 border border-teal/30 rounded-lg p-4">
                  <p className="text-xs text-slate-medium font-accent font-semibold">
                    📧 Email sent to: {exitModalEmail}
                  </p>
                </div>
              </div>
            ) : (
              <>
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
                    disabled={isExitModalSubmitting}
                  />
                  <Select
                    value={exitModalIndustry}
                    onValueChange={setExitModalIndustry}
                    disabled={isExitModalSubmitting}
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
                    disabled={isExitModalSubmitting}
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
              </>
            )}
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

      {/* Footer */}
      <footer className="bg-slate-dark text-cream/70 border-t border-slate-medium/30 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
              <div className="text-xl font-display font-bold text-cream">
                Gentle Order
              </div>
              <p className="text-sm text-cream/60">
                System Architecture & Strategy for Regulated Industries
              </p>
            </div>

            <div>
              <h4 className="font-accent font-semibold text-cream mb-4">
                Services
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-teal transition-colors">
                    Workflow Architecture
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-teal transition-colors">
                    Systems Integration
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-teal transition-colors">
                    Change Strategy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-accent font-semibold text-cream mb-4">
                Industries
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-teal transition-colors">
                    Healthcare
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-teal transition-colors">
                    Education
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-teal transition-colors">
                    B2B SaaS
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-accent font-semibold text-cream mb-4">
                Connect
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-teal transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-teal transition-colors">
                    Email
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-teal transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-medium/20 pt-8 text-center text-sm text-cream/50">
            <p>
              © 2026 Gentle Order. Building Systems, Strategy, Design, and UX
              Strategy Consulting Globally.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Counter Animation Component
function CounterAnimation({ targetValue }: { targetValue: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let current = 0;
          const increment = targetValue / 30;
          const timer = setInterval(() => {
            current += increment;
            if (current >= targetValue) {
              setCount(targetValue);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 30);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [targetValue]);

  return <span ref={ref}>{count}</span>;
}

// FAQ Item Component
function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <Accordion
      type="single"
      collapsible
      className="border border-border rounded-lg"
    >
      <AccordionItem value={question} className="border-none">
        <AccordionTrigger className="px-6 py-4 hover:bg-slate-medium/5 transition-colors rounded-lg [&[data-state=open]]:bg-teal/5">
          <span className="text-left font-accent font-semibold text-slate-dark">
            {question}
          </span>
        </AccordionTrigger>
        <AccordionContent className="px-6 pb-4 text-slate-medium">
          {answer}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
