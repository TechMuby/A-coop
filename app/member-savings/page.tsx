import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  User,
  CreditCard,
  Target,
  ShoppingCart,
  TrendingUp,
  Bell,
  CheckCircle2,
  AlertCircle,
  Calendar,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function MemberSavingsPage() {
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
        <Badge className="mb-4 bg-secondary text-white">Module 1</Badge>
        <h1 className="text-5xl font-bold mb-6">Member Registration & Savings System</h1>
        <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
          Comprehensive documentation of member onboarding, identity management, automated savings mechanisms, and
          wealth accumulation features
        </p>
      </section>

      {/* Member Registration */}
      <section id="registration" className="container mx-auto px-4 py-12">
        <Card className="border-2 border-primary/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-3xl">1.1 Member Registration & Unique ID System</CardTitle>
                <CardDescription>Identity verification and account initialization protocol</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose max-w-none">
              <h3 className="text-2xl font-serif text-primary mb-4">System Architecture</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The member registration system serves as the foundational entry point into the A-Coop ecosystem. Upon
                registration, each member receives a{" "}
                <strong className="text-foreground">unique, immutable member identification number</strong> that serves
                as their permanent digital identity within the cooperative framework.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3">Registration Data Requirements</h4>
              <div className="grid md:grid-cols-2 gap-4 mb-6 not-prose">
                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-secondary" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-1 text-muted-foreground">
                    <p>• Full legal name (as per government ID)</p>
                    <p>• Date of birth and age verification</p>
                    <p>• Gender and marital status</p>
                    <p>• National identification number</p>
                    <p>• Biometric data (fingerprint/facial recognition)</p>
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-secondary" />
                      Contact & Employment
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-1 text-muted-foreground">
                    <p>• Primary phone number (verified via OTP)</p>
                    <p>• Email address (verified)</p>
                    <p>• Residential address with proof</p>
                    <p>• Employment status and employer details</p>
                    <p>• Monthly income range declaration</p>
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-secondary" />
                      Banking Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-1 text-muted-foreground">
                    <p>• Bank account number and name</p>
                    <p>• Bank Verification Number (BVN)</p>
                    <p>• Preferred payment method selection</p>
                    <p>• Automated deduction authorization</p>
                    <p>• Next-of-kin details for emergencies</p>
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-secondary" />
                      Cooperative Specifics
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-1 text-muted-foreground">
                    <p>• Referral source or sponsor member ID</p>
                    <p>• Initial contribution amount</p>
                    <p>• Savings plan selection preferences</p>
                    <p>• Agreed terms and conditions acceptance</p>
                    <p>• Digital signature and timestamp</p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-semibold text-foreground mb-3">Member ID Generation Algorithm</h4>
              <Card className="border-accent/30 bg-accent/5 not-prose mb-4">
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    The system employs a cryptographically secure ID generation protocol combining multiple data points:
                  </p>
                  <div className="bg-background/50 p-4 rounded-md font-mono text-sm">
                    <p className="text-foreground mb-2">
                      ID Format: <span className="text-primary font-bold">AC-YYYY-XXX-NNN</span>
                    </p>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      • AC = A-Coop prefix
                      <br />• YYYY = Year of registration
                      <br />• XXX = Branch or chapter code
                      <br />• NNN = Sequential member number with check digit
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                    <strong className="text-foreground">Example:</strong> AC-2024-LAG-1247 represents the 1,247th member
                    registered in the Lagos chapter during 2024.
                  </p>
                </CardContent>
              </Card>

              <h4 className="text-xl font-semibold text-foreground mb-3">Verification & Approval Workflow</h4>
              <div className="space-y-3 mb-4">
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Step 1: Automated Validation</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      System validates ID documents against government databases, checks BVN authenticity, and verifies
                      phone/email through OTP confirmation.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Step 2: Administrative Review</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Compliance officer reviews application for completeness, cross-references provided information,
                      and assesses initial risk profile based on employment stability.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Step 3: Board Approval (if required)</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      For high-income or corporate-affiliated members, registration requires executive board endorsement
                      to ensure alignment with cooperative policies.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Step 4: Account Activation</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Upon approval, member ID is generated, welcome package sent digitally, and initial payment
                      instructions provided. Member gains full system access within 24 hours.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-semibold text-foreground mb-3">Security & Privacy Considerations</h4>
              <p className="text-muted-foreground leading-relaxed mb-4">
                All personal data is encrypted at rest using AES-256 encryption and in transit via TLS 1.3. Biometric
                data is stored as irreversible hashes, never as raw images. Access to sensitive fields is restricted by
                role-based permissions, with comprehensive audit logging of all data access events.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Automated Savings */}
      <section id="savings" className="container mx-auto px-4 py-12">
        <Card className="border-2 border-secondary/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <CardTitle className="text-3xl">1.2 Automated Monthly Savings System</CardTitle>
                <CardDescription>Multi-channel deduction mechanisms and contribution tracking</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose max-w-none">
              <h3 className="text-2xl font-serif text-secondary mb-4">Payment Channel Architecture</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The A-Coop platform supports three distinct contribution modalities, each optimized for different member
                employment situations and payment preferences. This multi-channel approach ensures maximum participation
                and consistency in savings accumulation.
              </p>

              <div className="grid md:grid-cols-3 gap-6 not-prose mb-8">
                <Card className="border-primary/30 bg-primary/5">
                  <CardHeader>
                    <Badge className="mb-2 bg-primary">Channel 1</Badge>
                    <CardTitle className="text-lg">Salary Deduction</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-3 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Mechanism:</strong> Integration with employer payroll systems
                      via API or manual batch processing. Deduction occurs before salary disbursement.
                    </p>
                    <p>
                      <strong className="text-foreground">Eligibility:</strong> Formal sector employees with verified
                      employment contracts and employer participation agreements.
                    </p>
                    <p>
                      <strong className="text-foreground">Advantages:</strong> Zero default risk, automatic consistency,
                      priority loan eligibility, highest trust score contribution.
                    </p>
                    <p>
                      <strong className="text-foreground">Process:</strong> Member authorizes deduction via signed
                      mandate. Cooperative establishes relationship with HR department. Monthly reconciliation ensures
                      accuracy.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <Badge className="mb-2 bg-secondary text-white">Channel 2</Badge>
                    <CardTitle className="text-lg">Institutional Auto-Pay</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-3 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Mechanism:</strong> Direct debit authorization from member's
                      bank account via Standing Order or Direct Debit mandate.
                    </p>
                    <p>
                      <strong className="text-foreground">Eligibility:</strong> Self-employed, freelancers, or business
                      owners with stable income and active bank accounts showing regular deposits.
                    </p>
                    <p>
                      <strong className="text-foreground">Advantages:</strong> Flexible scheduling, member-controlled
                      amounts, suitable for variable income patterns.
                    </p>
                    <p>
                      <strong className="text-foreground">Process:</strong> Member completes bank mandate form. System
                      initiates monthly debit on selected date. Failed transactions trigger alert and grace period.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-accent/30 bg-accent/5">
                  <CardHeader>
                    <Badge className="mb-2 bg-accent text-primary">Channel 3</Badge>
                    <CardTitle className="text-lg">Manual Direct Payment</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-3 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Mechanism:</strong> Member-initiated transfers via bank
                      transfer, mobile money, card payment, or physical cash deposit at cooperative office.
                    </p>
                    <p>
                      <strong className="text-foreground">Eligibility:</strong> All members, particularly those with
                      irregular income, cash-based businesses, or preference for payment control.
                    </p>
                    <p>
                      <strong className="text-foreground">Advantages:</strong> Complete flexibility, no third-party
                      dependencies, accommodates irregular income earners.
                    </p>
                    <p>
                      <strong className="text-foreground">Process:</strong> System generates payment reference for each
                      transaction. Member makes payment and uploads receipt. Admin confirms and credits account.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-semibold text-foreground mb-3">Contribution Tracking & Reconciliation</h4>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Every contribution is recorded with comprehensive metadata including timestamp, payment source, amount,
                transaction reference, and processing status. The system maintains three parallel ledgers:
              </p>

              <div className="space-y-3 mb-6 not-prose">
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Individual Member Ledger</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Chronological record of all savings contributions, withdrawals, interest accruals, and dividend
                      allocations specific to each member's account.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Collective Pool Ledger</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Aggregated view of total cooperative savings, showing inflows, outflows (loans), and overall
                      liquidity position for treasury management.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-accent">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Bank Reconciliation Ledger</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Matches system records against actual bank statements, identifying discrepancies and ensuring
                      financial integrity through automated reconciliation algorithms.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-semibold text-foreground mb-3">Default Management Protocol</h4>
              <Card className="border-error/30 bg-error/5 not-prose mb-4">
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-error" />
                      Grace Period (Days 1-7)
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Automated reminder sent via SMS, email, and push notification. Member encouraged to make payment
                      before end of grace period to maintain trust score.
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-warning" />
                      Penalty Phase (Days 8-14)
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Late payment penalty of 2% applied. Personal contact initiated by member services team. Trust
                      score begins degradation. Loan applications temporarily suspended.
                    </p>
                  </div>

                  <div>
                    <p className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-error" />
                      Default Status (Day 15+)
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Account marked as defaulting. Escalation to management committee. Potential suspension of
                      benefits. Recovery protocol initiated. Significant trust score reduction affecting future
                      eligibility.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Purpose-Based Savings */}
      <section id="purpose-savings" className="container mx-auto px-4 py-12">
        <Card className="border-2 border-accent/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Target className="h-6 w-6 text-accent" />
              </div>
              <div>
                <CardTitle className="text-3xl">1.3 Purpose-Based Savings Pools</CardTitle>
                <CardDescription>Goal-oriented wealth accumulation with tailored withdrawal rules</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                A-Coop recognizes that effective savings require psychological commitment to specific goals. The
                platform enables members to create multiple savings sub-accounts, each dedicated to a particular life
                objective with customized contribution rates and access restrictions.
              </p>

              <div className="grid md:grid-cols-2 gap-6 not-prose mb-8">
                <Card className="border-primary/30 bg-primary/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      Retirement Savings Plan
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Purpose:</strong> Long-term wealth accumulation for
                      post-employment financial security.
                    </p>
                    <p>
                      <strong className="text-foreground">Contribution:</strong> Minimum 10% of monthly savings
                      allocation. Automatic escalation annually.
                    </p>
                    <p>
                      <strong className="text-foreground">Interest Rate:</strong> Premium rate of 8-10% annually,
                      compounded quarterly.
                    </p>
                    <p>
                      <strong className="text-foreground">Withdrawal Rules:</strong> Locked until age 60 or 20 years
                      membership, whichever comes first. Emergency withdrawals penalized at 15%.
                    </p>
                    <p>
                      <strong className="text-foreground">Benefits:</strong> Highest dividend allocation priority,
                      special loan terms, retirement gift bonus.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Target className="h-5 w-5 text-secondary" />
                      Emergency Fund
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Purpose:</strong> Safety net for unexpected financial shocks
                      (medical, job loss, urgent repairs).
                    </p>
                    <p>
                      <strong className="text-foreground">Target Amount:</strong> Recommended 6 months of average
                      monthly savings.
                    </p>
                    <p>
                      <strong className="text-foreground">Interest Rate:</strong> Standard rate of 5% annually,
                      prioritizing liquidity over returns.
                    </p>
                    <p>
                      <strong className="text-foreground">Withdrawal Rules:</strong> Instant access with documentation
                      of emergency. Maximum 2 withdrawals per year.
                    </p>
                    <p>
                      <strong className="text-foreground">Replenishment:</strong> Automatic top-up allocation after
                      withdrawal until target restored.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-accent/30 bg-accent/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-accent" />
                      Investment/Business Capital
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Purpose:</strong> Accumulation for business startup,
                      expansion, or significant investment opportunities.
                    </p>
                    <p>
                      <strong className="text-foreground">Contribution:</strong> Flexible amounts with minimum monthly
                      threshold.
                    </p>
                    <p>
                      <strong className="text-foreground">Interest Rate:</strong> Tiered based on balance: 6-9%
                      annually.
                    </p>
                    <p>
                      <strong className="text-foreground">Withdrawal Rules:</strong> Requires business plan submission
                      and approval. Partial withdrawals permitted with justification.
                    </p>
                    <p>
                      <strong className="text-foreground">Support:</strong> Access to business advisory services and
                      mentorship when reaching milestones.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Target className="h-5 w-5 text-secondary" />
                      Education Fund
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Purpose:</strong> Funding for self, spouse, or children's
                      education expenses (tuition, books, housing).
                    </p>
                    <p>
                      <strong className="text-foreground">Contribution:</strong> Member-determined based on educational
                      timeline and cost projections.
                    </p>
                    <p>
                      <strong className="text-foreground">Interest Rate:</strong> 7% annually with educational milestone
                      bonuses.
                    </p>
                    <p>
                      <strong className="text-foreground">Withdrawal Rules:</strong> Semester/term-based disbursements
                      tied to admission proof and fee schedules.
                    </p>
                    <p>
                      <strong className="text-foreground">Bonus Feature:</strong> Cooperative matches 5% of
                      contributions for members with 5+ years tenure.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-semibold text-foreground mb-3">Cross-Pool Transfer Mechanism</h4>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Members can reallocate funds between purposes with approval and transparency. Transfers from long-term
                (retirement) to short-term (emergency) accounts incur 5% penalty to discourage impulsive decisions.
                Conversely, transfers from general to retirement savings receive 2% bonus incentive, encouraging
                disciplined long-term thinking.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Additional sections... */}
      <section id="commodity" className="container mx-auto px-4 py-12">
        <Card className="border-2 border-primary/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <ShoppingCart className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-3xl">1.4 Commodity Booking & Group Purchasing</CardTitle>
                <CardDescription>Leveraging collective buying power for essential goods</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                Beyond financial services, A-Coop creates tangible value through collective procurement of essential
                commodities at wholesale prices. This feature transforms the cooperative into a complete economic
                empowerment platform.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3">How It Works</h4>
              <div className="space-y-3 mb-6 not-prose">
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Phase 1: Product Listing & Pricing</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Cooperative procurement team identifies seasonal high-demand goods (rice, cooking oil, fertilizer,
                      building materials). Negotiates bulk pricing with suppliers, passing 15-30% discount to members.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Phase 2: Member Pre-Orders</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Products listed in app with pricing, specifications, and order deadline. Members reserve
                      quantities using accumulated savings or dedicated commodity savings pool. Minimum order thresholds
                      ensure bulk pricing viability.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-accent">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-1">Phase 3: Bulk Purchase & Distribution</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Once threshold met, cooperative places order. Members receive pickup notifications with location
                      and timeframe. Quality assurance conducted before distribution. Payment deducted from savings or
                      financed as short-term zero-interest loan.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-semibold text-foreground mb-3">Savings-Based Booking Advantage</h4>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Members with higher savings balances receive priority allocation during supply constraints. Those using
                dedicated "commodity savings" accounts get additional 5% discount. This incentivizes consistent saving
                while delivering immediate, tangible benefits beyond abstract interest rates.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Alerts System */}
      <section id="alerts" className="container mx-auto px-4 py-12">
        <Card className="border-2 border-secondary/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Bell className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <CardTitle className="text-3xl">1.5 Intelligent Alert & Reminder System</CardTitle>
                <CardDescription>Multi-channel engagement ensuring payment consistency</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                Maintaining consistent savings requires behavioral nudges and timely reminders. A-Coop's intelligent
                notification engine uses predictive analytics to optimize message timing and content for maximum
                engagement.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3">Notification Categories & Triggers</h4>
              <div className="grid md:grid-cols-2 gap-4 mb-6 not-prose">
                <Card className="border-primary/30 bg-primary/5">
                  <CardHeader>
                    <CardTitle className="text-base">Payment Reminders</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground leading-relaxed space-y-1">
                    <p>• 3 days before scheduled deduction</p>
                    <p>• Day of expected contribution</p>
                    <p>• 2 days after missed payment (grace period)</p>
                    <p>• Weekly reminders during default phase</p>
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <CardTitle className="text-base">Financial Updates</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground leading-relaxed space-y-1">
                    <p>• Monthly savings summary with growth chart</p>
                    <p>• Milestone achievements (₦100k, ₦500k, ₦1M)</p>
                    <p>• Interest credit notifications</p>
                    <p>• Dividend declaration announcements</p>
                  </CardContent>
                </Card>

                <Card className="border-accent/30 bg-accent/5">
                  <CardHeader>
                    <CardTitle className="text-base">Loan & Credit</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground leading-relaxed space-y-1">
                    <p>• Loan eligibility threshold reached</p>
                    <p>• Application status updates</p>
                    <p>• Repayment due date reminders</p>
                    <p>• Credit score changes</p>
                  </CardContent>
                </Card>

                <Card className="border-secondary/30 bg-secondary/5">
                  <CardHeader>
                    <CardTitle className="text-base">Cooperative Activities</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground leading-relaxed space-y-1">
                    <p>• AGM and meeting invitations</p>
                    <p>• New commodity listings</p>
                    <p>• Policy updates and changes</p>
                    <p>• Educational content and tips</p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-semibold text-foreground mb-3">Multi-Channel Delivery Strategy</h4>
              <p className="text-muted-foreground leading-relaxed">
                Critical notifications (payment reminders, loan approvals) delivered via SMS, push notification, AND
                email simultaneously. Non-urgent updates use push notifications with in-app messaging. Members can
                customize notification preferences while maintaining mandatory alerts for payment obligations and legal
                notices.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Navigation */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex gap-4 justify-between">
          <Button variant="outline" size="lg" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Back to Overview
            </Link>
          </Button>
          <Button size="lg" className="bg-secondary hover:bg-secondary/90" asChild>
            <Link href="/loan-credit">
              Next: Loan & Credit System
              <ArrowLeft className="ml-2 h-5 w-5 rotate-180" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
