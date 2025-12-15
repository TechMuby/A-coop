import Image from "next/image"
import {
  FileText,
  Users,
  TrendingUp,
  Shield,
  Award,
  Target,
  DollarSign,
  Calendar,
  ShoppingCart,
  PieChart,
  Bell,
  MessageCircle,
  LayoutDashboard,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function TechnicalReport() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-muted via-background to-muted/50">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image src="/images/a-coop-logo.png" alt="A-Coop Logo" width={120} height={120} className="h-16 w-auto" />
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="#overview" className="hover:text-primary transition-colors">
              Overview
            </Link>
            <Link href="#features" className="hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="#architecture" className="hover:text-primary transition-colors">
              Architecture
            </Link>
            <Link href="#workflow" className="hover:text-primary transition-colors">
              Workflow
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <Badge className="mb-4 bg-accent text-primary font-semibold px-4 py-2">Technical System Design Document</Badge>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
          A-Coop Smart Cooperative
          <span className="block text-primary mt-2">Mobile Application</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty leading-relaxed">
          A comprehensive digital cooperative management system built on trust, transparency, and sustainable wealth
          accumulation principles
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            <FileText className="mr-2 h-5 w-5" />
            View Full Report
          </Button>
          <Button size="lg" variant="outline">
            <LayoutDashboard className="mr-2 h-5 w-5" />
            System Demo
          </Button>
        </div>
      </section>

      {/* Executive Summary */}
      <section id="overview" className="container mx-auto px-4 py-16">
        <Card className="border-2 border-primary/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl">Executive Summary</CardTitle>
            <CardDescription className="text-base leading-relaxed">
              Comprehensive overview of the A-Coop cooperative management platform
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 text-base leading-relaxed">
            <div className="prose max-w-none">
              <h3 className="text-2xl font-serif text-primary mb-4">System Purpose & Vision</h3>
              <p className="text-muted-foreground mb-4">
                The A-Coop Smart Cooperative Mobile Application represents a paradigm shift in how cooperative societies
                manage member finances, cultivate trust, and facilitate collective wealth building. This system
                digitizes traditional cooperative operations while maintaining the core values of mutual benefit,
                transparency, and financial discipline that underpin successful cooperative movements.
              </p>
              <p className="text-muted-foreground mb-4">
                Operating under the motto <strong className="text-foreground">"Where Trust Builds Wealth"</strong>, the
                platform creates a technological infrastructure that enables members to save systematically, access
                loans based on merit and contribution history, and participate in profit-sharing mechanisms that reward
                consistent participation and fiscal responsibility.
              </p>

              <h3 className="text-2xl font-serif text-primary mb-4 mt-8">Core Design Principles</h3>
              <div className="grid md:grid-cols-2 gap-6 not-prose">
                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <Shield className="h-10 w-10 text-secondary mb-2" />
                    <CardTitle className="text-lg">Trust-Based Architecture</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground leading-relaxed">
                    Every transaction, payment, and financial activity is recorded immutably, creating an auditable
                    trust score that determines member benefits and loan eligibility.
                  </CardContent>
                </Card>

                <Card className="border-accent/30 bg-accent/5">
                  <CardHeader>
                    <TrendingUp className="h-10 w-10 text-accent mb-2" />
                    <CardTitle className="text-lg">Automated Financial Discipline</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground leading-relaxed">
                    Automatic deduction mechanisms ensure consistent savings without manual intervention, building
                    wealth through systematic accumulation.
                  </CardContent>
                </Card>

                <Card className="border-primary/30 bg-primary/5">
                  <CardHeader>
                    <PieChart className="h-10 w-10 text-primary mb-2" />
                    <CardTitle className="text-lg">Transparent Profit Distribution</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground leading-relaxed">
                    Real-time visibility into cooperative financial performance with algorithmic dividend calculations
                    based on contribution levels and duration.
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <Target className="h-10 w-10 text-secondary mb-2" />
                    <CardTitle className="text-lg">Purpose-Driven Lending</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground leading-relaxed">
                    Loan classification by purpose enables better risk management and creates accountability around
                    borrowed capital utilization.
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* System Features Overview */}
      <section id="features" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Comprehensive Feature Set</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Fourteen interconnected modules working seamlessly to create a complete cooperative ecosystem
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Link href={feature.link} key={index}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:border-primary/40 cursor-pointer group">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Continue to detailed pages */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-br from-primary to-secondary text-white border-0 shadow-2xl">
          <CardContent className="p-12 text-center">
            <Award className="h-16 w-16 mx-auto mb-6 text-accent" />
            <h2 className="text-3xl font-bold mb-4">Complete Technical Documentation</h2>
            <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
              Explore detailed technical specifications, system architecture, integration workflows, and implementation
              guidelines for each module
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/member-savings">Member & Savings System</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/loan-credit">Loan & Credit System</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/admin-workflow">Admin & Workflow</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card/50 py-12">
        <div className="container mx-auto px-4 text-center">
          <Image
            src="/images/a-coop-logo.png"
            alt="A-Coop"
            width={100}
            height={100}
            className="h-12 w-auto mx-auto mb-4"
          />
          <p className="text-sm text-muted-foreground">
            © 2025 A-Coop. 
Zeal Resourse Center

          </p>
        </div>
      </footer>
    </div>
  )
}

const features = [
  {
    icon: Users,
    title: "Member Registration & ID System",
    description:
      "Unique identifier generation with comprehensive KYC verification, ensuring member authenticity and enabling personalized tracking throughout their cooperative journey.",
    link: "/member-savings#registration",
  },
  {
    icon: DollarSign,
    title: "Automated Savings Deduction",
    description:
      "Multi-channel payment integration supporting salary deductions, institutional auto-pay, and manual contributions with configurable frequency and amounts.",
    link: "/member-savings#savings",
  },
  {
    icon: Target,
    title: "Purpose-Based Savings Pools",
    description:
      "Segregated savings accounts for specific goals (retirement, education, emergency) with dedicated tracking and withdrawal rules aligned to purpose.",
    link: "/member-savings#purpose-savings",
  },
  {
    icon: TrendingUp,
    title: "Trust-Based Credit Scoring",
    description:
      "Algorithmic reputation system evaluating payment consistency, savings history, loan repayment records, and cooperative participation to determine creditworthiness.",
    link: "/loan-credit#credit-score",
  },
  {
    icon: FileText,
    title: "Intelligent Loan Eligibility Engine",
    description:
      "Multi-factor assessment system considering tenure, savings balance, credit score, active loan status, and default history to calculate maximum borrowing capacity.",
    link: "/loan-credit#eligibility",
  },
  {
    icon: Shield,
    title: "Loan Management System",
    description:
      "Purpose-categorized lending (personal, business, emergency, education) with customized interest rates, repayment terms, and approval workflows.",
    link: "/loan-credit#loans",
  },
  {
    icon: Calendar,
    title: "Seasonal Loan Programs",
    description:
      "Special loan products for cultural and religious events (Ramadan, Ileya, Christmas) with preferential terms for members in good standing.",
    link: "/loan-credit#seasonal",
  },
  {
    icon: ShoppingCart,
    title: "Commodity Booking System",
    description:
      "Pre-order mechanism for essential goods leveraging collective purchasing power, with savings-based reservation and group discount benefits.",
    link: "/member-savings#commodity",
  },
  {
    icon: Award,
    title: "Retirement Wealth Builder",
    description:
      "Long-term savings plan with automatic deductions, higher interest accrual, and restricted access until retirement age or tenure completion.",
    link: "/member-savings#retirement",
  },
  {
    icon: PieChart,
    title: "Profit Sharing Dashboard",
    description:
      "Real-time cooperative financial performance visualization with dividend calculation transparency based on individual contribution ratios.",
    link: "/admin-workflow#profit",
  },
  {
    icon: Bell,
    title: "Smart Alert System",
    description:
      "Multi-channel notification engine for payment reminders, loan deadlines, dividend announcements, and cooperative updates via push, SMS, and email.",
    link: "/member-savings#alerts",
  },
  {
    icon: MessageCircle,
    title: "Member Support Portal",
    description:
      "Integrated enquiry submission, complaint tracking, and resolution workflow with admin escalation and response time monitoring.",
    link: "/admin-workflow#support",
  },
  {
    icon: LayoutDashboard,
    title: "Administrative Control Center",
    description:
      "Comprehensive management interface for member oversight, financial reconciliation, loan approvals, report generation, and system configuration.",
    link: "/admin-workflow#admin",
  },
  {
    icon: TrendingUp,
    title: "Payment Consistency Tracker",
    description:
      "Longitudinal analysis of member payment behavior with streak tracking, consistency scoring, and predictive default risk assessment.",
    link: "/loan-credit#tracking",
  },
]
