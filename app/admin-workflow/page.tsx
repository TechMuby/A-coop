import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  LayoutDashboard,
  PieChart,
  MessageCircle,
  FileText,
  Users,
  Activity,
  Shield,
  TrendingUp,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function AdminWorkflowPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-muted via-background to-muted/50">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4">
            <Image src="/images/a-coop-logo.png" alt="A-Coop Logo" width={120} height={120} className="h-16 w-auto" />
          </Link>
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Overview
            </Link>
          </Button>
        </div>
      </header>

      {/* Page Header */}
      <section className="container mx-auto px-4 py-12">
        <Badge className="mb-4 bg-accent text-primary">Module 3</Badge>
        <h1 className="text-5xl font-bold mb-6">Administrative Control & Member Workflow</h1>
        <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
          Comprehensive management dashboard, profit distribution transparency, member support systems, and complete
          operational workflows
        </p>
      </section>

      {/* Admin Dashboard */}
      <section id="admin" className="container mx-auto px-4 py-12">
        <Card className="border-2 border-primary/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <LayoutDashboard className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-3xl">3.1 Administrative Control Center</CardTitle>
                <CardDescription>Comprehensive cooperative management interface and oversight tools</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                The admin dashboard serves as the central nervous system of the A-Coop platform, providing cooperative
                management with real-time visibility into member activities, financial flows, and system health metrics.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3">Core Dashboard Modules</h4>
              <div className="grid md:grid-cols-2 gap-6 not-prose mb-8">
                <Card className="border-primary/30 bg-primary/5">
                  <CardHeader>
                    <Users className="h-8 w-8 text-primary mb-2" />
                    <CardTitle className="text-lg">Member Management</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Registration Approvals:</strong> Review pending applications,
                      verify documentation, approve or reject with reasons
                    </p>
                    <p>
                      <strong className="text-foreground">Member Search:</strong> Comprehensive search by ID, name,
                      phone, email with instant profile access
                    </p>
                    <p>
                      <strong className="text-foreground">Status Management:</strong> Suspend, reactivate, or terminate
                      memberships with audit trail
                    </p>
                    <p>
                      <strong className="text-foreground">Bulk Operations:</strong> Mass notifications, policy updates,
                      contribution adjustments
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <Activity className="h-8 w-8 text-secondary mb-2" />
                    <CardTitle className="text-lg">Financial Monitoring</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Real-Time Balances:</strong> Total savings pool, outstanding
                      loans, available liquidity
                    </p>
                    <p>
                      <strong className="text-foreground">Transaction Logs:</strong> Filterable history of all
                      contributions, withdrawals, loan disbursements
                    </p>
                    <p>
                      <strong className="text-foreground">Reconciliation Tools:</strong> Bank statement matching,
                      discrepancy identification
                    </p>
                    <p>
                      <strong className="text-foreground">Cash Flow Projections:</strong> Predictive analytics for
                      liquidity planning
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-accent/30 bg-accent/5">
                  <CardHeader>
                    <FileText className="h-8 w-8 text-accent mb-2" />
                    <CardTitle className="text-lg">Loan Administration</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Application Queue:</strong> Pending loan requests ordered by
                      priority and eligibility
                    </p>
                    <p>
                      <strong className="text-foreground">Approval Workflow:</strong> Multi-level authorization based on
                      loan amount thresholds
                    </p>
                    <p>
                      <strong className="text-foreground">Risk Assessment:</strong> Automated alerts for high-risk
                      applications requiring scrutiny
                    </p>
                    <p>
                      <strong className="text-foreground">Disbursement Tracking:</strong> Monitor approved loans through
                      payment processing
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <Activity className="h-8 w-8 text-secondary mb-2" />
                    <CardTitle className="text-lg">Reporting & Analytics</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Financial Statements:</strong> Auto-generated monthly balance
                      sheets, income statements
                    </p>
                    <p>
                      <strong className="text-foreground">Member Statistics:</strong> Growth rates, churn analysis,
                      engagement metrics
                    </p>
                    <p>
                      <strong className="text-foreground">Performance KPIs:</strong> Default rates, average savings
                      growth, loan utilization
                    </p>
                    <p>
                      <strong className="text-foreground">Compliance Reports:</strong> Regulatory filings, audit
                      preparation documentation
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-semibold text-foreground mb-3">Role-Based Access Control</h4>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The system implements granular permission management with four primary administrative roles:
              </p>

              <div className="space-y-3 not-prose mb-6">
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Super Administrator (Board President/CEO)</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Full system access including member data modification, financial transactions, policy
                      configuration, user role assignment, and system settings. All actions logged for board audit.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Financial Officer (Treasurer/Accountant)</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Access to financial records, transaction verification, loan disbursement approval, reconciliation
                      tools. Cannot modify member personal data or delete records.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-accent">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Loan Officer</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Review loan applications, conduct eligibility assessments, recommend approvals. Cannot disburse
                      funds or modify savings records. Focused operational role.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Member Services Officer</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Handle enquiries, manage complaints, assist with registration, view member profiles (read-only).
                      No financial transaction authority. Customer-facing support role.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Profit Sharing */}
      <section id="profit" className="container mx-auto px-4 py-12">
        <Card className="border-2 border-secondary/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                <PieChart className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <CardTitle className="text-3xl">3.2 Profit Sharing & Dividend Transparency</CardTitle>
                <CardDescription>Algorithmic distribution and real-time performance visibility</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                A defining feature of cooperatives is member ownership of collective profits. A-Coop brings
                unprecedented transparency to this process through real-time dashboards showing cooperative financial
                performance and individual dividend calculations.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3">Profit Generation Sources</h4>
              <div className="grid md:grid-cols-2 gap-4 not-prose mb-6">
                <Card className="border-primary/30 bg-primary/5">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2">Loan Interest Income</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Primary revenue stream from interest charged on member loans. Typical rates of 8-12% annually
                      generate sustainable income while remaining affordable for borrowers.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2">Investment Returns</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Conservative investment of reserve funds in government bonds, treasury bills, and approved
                      fixed-income securities generating 5-7% returns.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-accent/30 bg-accent/5">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2">Commodity Trading Margin</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Small markup (5-10%) on bulk commodity purchases covering logistics and administration costs while
                      providing value to members.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2">Late Payment Penalties</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Fees from delayed contributions and loan repayments, reinvested into cooperative capital pool for
                      member benefit.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-semibold text-foreground mb-3">Dividend Calculation Formula</h4>
              <Card className="border-accent/30 bg-accent/5 not-prose mb-6">
                <CardContent className="p-6 space-y-4">
                  <div className="bg-background/50 p-6 rounded-md">
                    <p className="font-mono text-sm text-primary mb-3">
                      Individual Dividend = (Net Profit * Distribution Rate) * Member Contribution Share
                    </p>

                    <div className="space-y-3 text-sm">
                      <div>
                        <p className="font-semibold text-foreground mb-1">Step 1: Calculate Member Share</p>
                        <p className="text-muted-foreground font-mono text-xs leading-relaxed">
                          Share = (Member's Total Contributions in Period) / (Total Cooperative Contributions)
                        </p>
                      </div>

                      <div>
                        <p className="font-semibold text-foreground mb-1">Step 2: Apply Tenure Multiplier</p>
                        <p className="text-muted-foreground leading-relaxed">
                          5+ years: 1.2 | 3-5 years: 1.1 | 1-3 years: 1.0 | Less than 1 year: 0.8
                        </p>
                      </div>

                      <div>
                        <p className="font-semibold text-foreground mb-1">Step 3: Profit Distribution Rate</p>
                        <p className="text-muted-foreground leading-relaxed">
                          Typically 60-70% of net profit distributed to members, 20-30% retained as reserves, 10% for
                          community development/charity
                        </p>
                      </div>
                    </div>

                    <div className="border-t mt-4 pt-4">
                      <p className="font-semibold text-foreground mb-2">Practical Example:</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Cooperative annual profit: ₦5,000,000
                        <br />
                        Distribution rate: 65% = ₦3,250,000
                        <br />
                        Total contributions: ₦50,000,000
                        <br />
                        Member A contributed: ₦500,000 (1% share)
                        <br />
                        Member A tenure: 4 years (1.1 multiplier)
                        <br />
                        <span className="font-mono text-foreground">
                          Member A dividend: ₦3,250,000 * 0.01 * 1.1 = ₦35,750
                        </span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h4 className="text-xl font-semibold text-foreground mb-3">Member Transparency Dashboard</h4>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Every member accesses a personal dashboard showing: their contribution percentage of total cooperative
                savings, real-time net profit figures updated monthly, projected dividend based on current performance,
                historical dividend payments with year-over-year growth, and cooperative financial health indicators
                (liquidity ratio, default rate, ROI). This transparency builds trust and encourages continued
                participation.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Member Support */}
      <section id="support" className="container mx-auto px-4 py-12">
        <Card className="border-2 border-accent/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <MessageCircle className="h-6 w-6 text-accent" />
              </div>
              <div>
                <CardTitle className="text-3xl">3.3 Member Support & Complaint Resolution</CardTitle>
                <CardDescription>Integrated enquiry system with tracking and escalation protocols</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                Effective member services are critical to cooperative satisfaction and retention. The A-Coop platform
                includes sophisticated support ticketing with automated routing, priority management, and resolution
                tracking.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3">Support Request Workflow</h4>
              <div className="space-y-3 not-prose mb-6">
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2">Stage 1: Member Submission</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Member submits enquiry/complaint via app interface, selects category (account, loan, payment,
                      technical), describes issue, attaches supporting documents. System generates unique ticket ID and
                      sends confirmation.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2">Stage 2: Automated Categorization</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      AI-powered classification assigns priority level (Critical/High/Medium/Low) based on keywords and
                      member status. Routes to appropriate department: Member Services (general), Finance (payment
                      issues), Loans (application queries), Tech Support (system problems).
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-accent">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2">Stage 3: Officer Assignment & Response</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Available officer receives notification, reviews ticket with full member context, investigates
                      issue, provides response with solution or additional information request. Target: 24-hour initial
                      response, 72-hour resolution for non-complex issues.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2">Stage 4: Resolution & Feedback</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Member confirms satisfaction or requests escalation. Ticket closed with resolution notes. System
                      sends satisfaction survey. Unresolved tickets auto-escalate to management after 7 days. Analytics
                      track resolution times and satisfaction scores.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-semibold text-foreground mb-3">Self-Service Knowledge Base</h4>
              <p className="text-muted-foreground leading-relaxed">
                To reduce support load, the app includes comprehensive FAQs, video tutorials, and interactive guides
                covering common scenarios: how to update payment method, understanding credit score calculation, loan
                application process walkthrough, dividend distribution explanation, and troubleshooting payment
                failures. Search functionality with natural language processing helps members find answers instantly
                before submitting tickets.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Complete Workflow */}
      <section id="workflow" className="container mx-auto px-4 py-12">
        <Card className="border-2 border-primary/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl">3.4 End-to-End Member Journey Workflow</CardTitle>
            <CardDescription>Complete system integration from registration to wealth accumulation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="prose max-w-none">
              <h4 className="text-2xl font-serif text-primary mb-4">Comprehensive System Flow</h4>

              <div className="space-y-6 not-prose">
                <div>
                  <Badge className="mb-3 bg-primary">Phase 1: Onboarding (Week 1)</Badge>
                  <Card className="border-primary/20">
                    <CardContent className="p-6">
                      <ol className="space-y-3 text-sm text-muted-foreground leading-relaxed list-decimal list-inside">
                        <li>Prospective member downloads app, completes registration form with KYC documents</li>
                        <li>System validates data, generates preliminary member ID pending approval</li>
                        <li>Admin reviews application, verifies documents, conducts background check if required</li>
                        <li>
                          Approval granted, permanent member ID assigned, welcome email sent with onboarding resources
                        </li>
                        <li>Member sets up payment method (salary deduction mandate or bank auto-debit)</li>
                        <li>First contribution made, account becomes active, dashboard access enabled</li>
                      </ol>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Badge className="mb-3 bg-secondary text-white">Phase 2: Savings Accumulation (Months 1-6)</Badge>
                  <Card className="border-secondary/20">
                    <CardContent className="p-6">
                      <ol className="space-y-3 text-sm text-muted-foreground leading-relaxed list-decimal list-inside">
                        <li>Automated monthly contributions processed without manual intervention</li>
                        <li>Member receives monthly statements showing balance growth and interest accrual</li>
                        <li>Credit score builds progressively with each on-time payment</li>
                        <li>Member allocates savings to different purpose pools (retirement, emergency, general)</li>
                        <li>System sends motivational messages at savings milestones (₦50K, ₦100K, ₦200K)</li>
                        <li>At 6-month mark, member becomes eligible for standard loans</li>
                      </ol>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Badge className="mb-3 bg-accent text-primary">Phase 3: First Loan Application (Month 7)</Badge>
                  <Card className="border-accent/20">
                    <CardContent className="p-6">
                      <ol className="space-y-3 text-sm text-muted-foreground leading-relaxed list-decimal list-inside">
                        <li>Member checks loan eligibility through app, sees maximum amount and terms</li>
                        <li>
                          Selects loan purpose (personal, business, education), enters amount and preferred repayment
                          period
                        </li>
                        <li>
                          Uploads supporting documents (business plan for business loans, admission letter for
                          education)
                        </li>
                        <li>System calculates interest rate based on credit score and loan type</li>
                        <li>Application submitted, loan officer reviews, conducts risk assessment</li>
                        <li>Approval decision communicated within 5-7 days with detailed breakdown of terms</li>
                        <li>Member accepts, funds disbursed to registered bank account within 24 hours</li>
                        <li>Repayment schedule generated, automatic deduction begins next month</li>
                      </ol>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Badge className="mb-3 bg-secondary text-white">Phase 4: Ongoing Engagement (Months 8-24)</Badge>
                  <Card className="border-secondary/20">
                    <CardContent className="p-6">
                      <ol className="space-y-3 text-sm text-muted-foreground leading-relaxed list-decimal list-inside">
                        <li>Member continues regular savings alongside loan repayment</li>
                        <li>Credit score increases with consistent repayment behavior</li>
                        <li>Member participates in commodity booking (bulk rice purchase for holiday)</li>
                        <li>Attends annual general meeting, votes on cooperative policies</li>
                        <li>Receives first annual dividend based on year's contributions</li>
                        <li>Completes loan repayment ahead of schedule, receives bonus points</li>
                        <li>Refers two new members, earns referral bonuses adding to savings</li>
                        <li>Applies for seasonal loan during Ramadan at preferential rate</li>
                      </ol>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Badge className="mb-3 bg-primary">Phase 5: Maturity & Wealth Realization (Year 3+)</Badge>
                  <Card className="border-primary/20">
                    <CardContent className="p-6">
                      <ol className="space-y-3 text-sm text-muted-foreground leading-relaxed list-decimal list-inside">
                        <li>Member reaches senior status, unlocks maximum loan multipliers and preferential rates</li>
                        <li>Accumulated savings cross ₦1M milestone, qualifies for investment advisory services</li>
                        <li>Uses business capital savings pool to access ₦500K loan for business expansion</li>
                        <li>Participates in cooperative investment opportunities (real estate, group bonds)</li>
                        <li>Retirement savings pool shows substantial growth due to higher interest and compounding</li>
                        <li>
                          Member becomes guarantor for new members, earning trust points and helping community grow
                        </li>
                        <li>Elected to loan approval committee, actively shapes cooperative direction</li>
                        <li>
                          At retirement or goal achievement, accesses full savings with accrued dividends and interest,
                          having built significant wealth through disciplined cooperative participation
                        </li>
                      </ol>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* System Benefits */}
      <section className="container mx-auto px-4 py-12">
        <Card className="bg-gradient-to-br from-secondary to-primary text-white border-0 shadow-2xl">
          <CardContent className="p-12">
            <h2 className="text-3xl font-bold mb-8 text-center">How A-Coop Ensures Sustainable Growth</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Shield className="h-6 w-6 text-accent" />
                  Accountability
                </h3>
                <p className="text-white/90 leading-relaxed text-sm">
                  Every transaction recorded immutably. Trust scores create reputational incentives. Multi-level
                  approval workflows prevent mismanagement. Comprehensive audit trails for regulatory compliance.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <PieChart className="h-6 w-6 text-accent" />
                  Transparency
                </h3>
                <p className="text-white/90 leading-relaxed text-sm">
                  Real-time financial dashboards accessible to all members. Algorithmic dividend calculations eliminate
                  favoritism. Open credit scoring criteria. Public financial statements and performance metrics.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-accent" />
                  Sustainability
                </h3>
                <p className="text-white/90 leading-relaxed text-sm">
                  Conservative lending ratios prevent overextension. Automated collections reduce default risk.
                  Purpose-based savings encourage long-term thinking. Profit reinvestment strengthens cooperative
                  capital base.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Conclusion */}
      <section className="container mx-auto px-4 py-12">
        <Card className="border-2 border-accent/30 shadow-lg">
          <CardContent className="p-12">
            <h2 className="text-3xl font-bold mb-6 text-center font-serif">
              Conclusion: Technology Empowering Cooperative Economics
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4 text-center max-w-4xl mx-auto">
              The A-Coop Smart Cooperative Mobile Application transforms traditional cooperative principles through
              digital innovation. By combining automated financial discipline, trust-based credit systems, transparent
              governance, and purpose-driven savings, the platform creates a comprehensive wealth-building ecosystem
              accessible to every member.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4 text-center max-w-4xl mx-auto">
              This technical architecture ensures that cooperatives can scale efficiently while maintaining the
              human-centered values of mutual support and collective prosperity. The result is a sustainable financial
              institution where consistent participation, responsible borrowing, and community engagement translate
              directly into tangible wealth accumulation and improved quality of life for all members.
            </p>
            <p className="text-center text-primary font-semibold text-xl mt-8">Where Trust Builds Wealth</p>
          </CardContent>
        </Card>
      </section>

      {/* Navigation */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex gap-4 justify-between">
          <Button variant="outline" size="lg" asChild>
            <Link href="/loan-credit">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Previous: Loan & Credit
            </Link>
          </Button>
          <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-5 w-5 rotate-180" />
              Return to Overview
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card/50 py-12 mt-12">
        <div className="container mx-auto px-4 text-center">
          <Image
            src="/images/a-coop-logo.png"
            alt="A-Coop"
            width={100}
            height={100}
            className="h-12 w-auto mx-auto mb-4"
          />
          <p className="text-sm text-muted-foreground mb-2">A-Coop Smart Cooperative Mobile Application</p>
          <p className="text-sm text-muted-foreground">Technical System Design & Architecture Document</p>
          <p className="text-xs text-muted-foreground mt-4">
            © 2025 A-Coop. Building Cooperative Wealth Through Technology.
          </p>
        </div>
      </footer>
    </div>
  )
}
