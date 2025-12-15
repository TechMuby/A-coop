import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Shield, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function LoanCreditPage() {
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
        <Badge className="mb-4 bg-primary text-white">Module 2</Badge>
        <h1 className="text-5xl font-bold mb-6">Loan & Credit Management System</h1>
        <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
          Trust-based lending framework with algorithmic credit scoring, intelligent eligibility assessment, and
          comprehensive risk management
        </p>
      </section>

      {/* Credit Scoring System */}
      <section id="credit-score" className="container mx-auto px-4 py-12">
        <Card className="border-2 border-primary/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-3xl">2.1 Trust-Based Credit Scoring Algorithm</CardTitle>
                <CardDescription>Multi-factor reputation system for creditworthiness assessment</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                Unlike traditional credit bureaus that rely solely on historical debt data, A-Coop's trust scoring
                system evaluates a member's complete financial behavior within the cooperative ecosystem. This holistic
                approach rewards consistent saving and responsible participation, not just absence of defaults.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3">Credit Score Components (Scale: 0-1000)</h4>

              <div className="space-y-4 not-prose mb-6">
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-bold text-foreground text-lg mb-1">Payment Consistency (35%)</p>
                        <p className="text-sm text-muted-foreground">Maximum contribution: 350 points</p>
                      </div>
                      <Badge className="bg-primary">Weight: 35%</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      Measures regularity and timeliness of savings contributions over membership duration.
                    </p>
                    <div className="bg-muted/50 p-4 rounded-md text-sm space-y-2">
                      <p>
                        <strong className="text-foreground">Perfect Record (350 pts):</strong> All payments on time for
                        entire membership
                      </p>
                      <p>
                        <strong className="text-foreground">Excellent (280-349 pts):</strong> 95%+ on-time rate, no
                        defaults
                      </p>
                      <p>
                        <strong className="text-foreground">Good (210-279 pts):</strong> 85-94% on-time, 1-2 grace
                        period payments
                      </p>
                      <p>
                        <strong className="text-foreground">Fair (140-209 pts):</strong> 75-84% on-time, occasional late
                        payments
                      </p>
                      <p>
                        <strong className="text-foreground">Poor (less than 140 pts):</strong> Below 75% consistency or
                        payment defaults
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-bold text-foreground text-lg mb-1">Savings Balance & Growth (25%)</p>
                        <p className="text-sm text-muted-foreground">Maximum contribution: 250 points</p>
                      </div>
                      <Badge className="bg-secondary text-white">Weight: 25%</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      Evaluates total accumulated savings and growth trajectory over time.
                    </p>
                    <div className="bg-muted/50 p-4 rounded-md text-sm space-y-2">
                      <p>
                        <strong className="text-foreground">Formula:</strong> (Current Balance / 12 / Monthly
                        Contribution) × Growth Factor
                      </p>
                      <p>
                        <strong className="text-foreground">Example:</strong> ₦600,000 balance ÷ 12 ÷ ₦50,000 = 1.0
                        baseline
                      </p>
                      <p>
                        <strong className="text-foreground">Growth Bonus:</strong> +10% points per year of consistent
                        10%+ annual growth
                      </p>
                      <p>
                        <strong className="text-foreground">Balance Tiers:</strong> ₦1M+ (250pts), ₦500K-1M (200pts),
                        ₦200K-500K (150pts)
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-accent">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-bold text-foreground text-lg mb-1">Loan Repayment History (20%)</p>
                        <p className="text-sm text-muted-foreground">Maximum contribution: 200 points</p>
                      </div>
                      <Badge className="bg-accent text-primary">Weight: 20%</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      Tracks historical loan behavior including repayment speed and default incidents.
                    </p>
                    <div className="bg-muted/50 p-4 rounded-md text-sm space-y-2">
                      <p>
                        <strong className="text-foreground">No Previous Loans:</strong> 100 points (neutral starting
                        position)
                      </p>
                      <p>
                        <strong className="text-foreground">All Loans Cleared:</strong> +20 points per successfully
                        completed loan (max 200)
                      </p>
                      <p>
                        <strong className="text-foreground">Early Repayment:</strong> +5 bonus points per month ahead of
                        schedule
                      </p>
                      <p>
                        <strong className="text-foreground">Late Repayment:</strong> -30 points per instance, -50 if
                        beyond 30 days
                      </p>
                      <p>
                        <strong className="text-foreground">Default Event:</strong> -200 points, requires rehabilitation
                        period
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-bold text-foreground text-lg mb-1">Membership Tenure (10%)</p>
                        <p className="text-sm text-muted-foreground">Maximum contribution: 100 points</p>
                      </div>
                      <Badge className="bg-secondary text-white">Weight: 10%</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      Rewards long-term commitment and cooperative loyalty.
                    </p>
                    <div className="bg-muted/50 p-4 rounded-md text-sm space-y-2">
                      <p>
                        <strong className="text-foreground">New Member (0-6 months):</strong> 10 points
                      </p>
                      <p>
                        <strong className="text-foreground">Establishing (6-12 months):</strong> 25 points
                      </p>
                      <p>
                        <strong className="text-foreground">Established (1-3 years):</strong> 50 points
                      </p>
                      <p>
                        <strong className="text-foreground">Senior (3-5 years):</strong> 75 points
                      </p>
                      <p>
                        <strong className="text-foreground">Veteran (5+ years):</strong> 100 points + elite member
                        status
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-bold text-foreground text-lg mb-1">Cooperative Engagement (10%)</p>
                        <p className="text-sm text-muted-foreground">Maximum contribution: 100 points</p>
                      </div>
                      <Badge className="bg-primary">Weight: 10%</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      Measures active participation beyond financial transactions.
                    </p>
                    <div className="bg-muted/50 p-4 rounded-md text-sm space-y-2">
                      <p>
                        <strong className="text-foreground">Meeting Attendance:</strong> +5 points per AGM/quarterly
                        meeting attended
                      </p>
                      <p>
                        <strong className="text-foreground">Referrals:</strong> +10 points per new member successfully
                        referred and active for more than 6 months
                      </p>
                      <p>
                        <strong className="text-foreground">Committee Service:</strong> +20 points for elected
                        positions, +10 for volunteer roles
                      </p>
                      <p>
                        <strong className="text-foreground">Training Completion:</strong> +5 points per financial
                        literacy or cooperative education program
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-semibold text-foreground mb-3">Score Interpretation & Member Impact</h4>
              <div className="grid md:grid-cols-3 gap-4 not-prose">
                <Card className="border-success/30 bg-success/5">
                  <CardHeader>
                    <Badge className="mb-2 bg-success">750-1000 Points</Badge>
                    <CardTitle className="text-lg text-success">Excellent Credit</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-1 leading-relaxed">
                    <p>• Maximum loan eligibility (up to 3× savings)</p>
                    <p>• Preferential interest rates (-2% reduction)</p>
                    <p>• Fast-track approval process</p>
                    <p>• Extended repayment terms available</p>
                    <p>• Priority commodity booking</p>
                  </CardContent>
                </Card>

                <Card className="border-primary/30 bg-primary/5">
                  <CardHeader>
                    <Badge className="mb-2 bg-primary">500-749 Points</Badge>
                    <CardTitle className="text-lg text-primary">Good Credit</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-1 leading-relaxed">
                    <p>• Standard loan eligibility (up to 2× savings)</p>
                    <p>• Standard interest rates</p>
                    <p>• Normal approval timeline (5-7 days)</p>
                    <p>• Standard repayment terms</p>
                    <p>• Full access to all benefits</p>
                  </CardContent>
                </Card>

                <Card className="border-warning/30 bg-warning/5">
                  <CardHeader>
                    <Badge className="mb-2 bg-warning">300-499 Points</Badge>
                    <CardTitle className="text-lg text-warning">Fair Credit</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-1 leading-relaxed">
                    <p>• Limited loan eligibility (up to 1× savings)</p>
                    <p>• Higher interest rates (+1% premium)</p>
                    <p>• Detailed review required</p>
                    <p>• Shorter repayment terms</p>
                    <p>• May require guarantor</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Rest of loan credit documentation continues... */}

      <section id="eligibility" className="container mx-auto px-4 py-12">
        <Card className="border-2 border-secondary/20 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-4 mb-2">
              <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <CardTitle className="text-3xl">2.2 Loan Eligibility Assessment Engine</CardTitle>
                <CardDescription>
                  Comprehensive qualification criteria and borrowing capacity calculation
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-6">
                A-Coop employs a multi-stage qualification process ensuring loans are only extended to members who
                demonstrate both the capacity and commitment to repay. This protective measure safeguards both the
                cooperative's financial health and prevents member over-indebtedness.
              </p>

              <h4 className="text-xl font-semibold text-foreground mb-3">Fundamental Eligibility Requirements</h4>
              <div className="space-y-3 mb-6 not-prose">
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Badge className="bg-primary">Requirement 1</Badge>
                      Minimum Membership Tenure
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">Standard Loans:</strong> 6 months active membership with
                      consistent contributions
                      <br />
                      <strong className="text-foreground">Emergency Loans:</strong> 3 months for urgent financial needs
                      <br />
                      <strong className="text-foreground">Rationale:</strong> Establishes track record and prevents
                      immediate exploitation of system
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Badge className="bg-secondary text-white">Requirement 2</Badge>
                      Minimum Savings Balance
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">Entry Threshold:</strong> Accumulated savings of at least
                      ₦50,000
                      <br />
                      <strong className="text-foreground">Variable by Loan Type:</strong> Business loans require
                      ₦100,000 minimum
                      <br />
                      <strong className="text-foreground">Rationale:</strong> Demonstrates financial discipline and
                      provides collateral buffer
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-accent">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Badge className="bg-accent text-primary">Requirement 3</Badge>
                      No Active Loans
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">Single Loan Policy:</strong> Only one active loan permitted at
                      any time
                      <br />
                      <strong className="text-foreground">Exception:</strong> Emergency loans may be approved alongside
                      existing loans with board discretion
                      <br />
                      <strong className="text-foreground">Rationale:</strong> Prevents debt accumulation and ensures
                      focused repayment efforts
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Badge className="bg-secondary text-white">Requirement 4</Badge>
                      Clean Repayment History
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">No Defaults:</strong> Zero loan defaults in membership history
                      <br />
                      <strong className="text-foreground">Rehabilitation Period:</strong> Members with past defaults
                      eligible after 12 months good standing
                      <br />
                      <strong className="text-foreground">Rationale:</strong> Protects cooperative funds and rewards
                      responsible financial behavior
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-4">
                    <p className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Badge className="bg-primary">Requirement 5</Badge>
                      Minimum Credit Score
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">Threshold:</strong> 400+ points for small loans, 550+ for
                      substantial amounts
                      <br />
                      <strong className="text-foreground">Assessment:</strong> Score must be current (calculated within
                      30 days)
                      <br />
                      <strong className="text-foreground">Rationale:</strong> Ensures overall creditworthiness beyond
                      meeting individual criteria
                    </p>
                  </CardContent>
                </Card>
              </div>

              <h4 className="text-xl font-semibold text-foreground mb-3">Maximum Loan Calculation Formula</h4>
              <Card className="border-accent/30 bg-accent/5 not-prose mb-6">
                <CardContent className="p-6 space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    The system calculates maximum borrowing capacity using a tiered multiplier approach based on credit
                    score and savings balance:
                  </p>
                  <div className="bg-background/50 p-6 rounded-md space-y-4">
                    <div>
                      <p className="font-mono text-sm text-primary mb-2">Base Formula:</p>
                      <p className="font-mono text-lg text-foreground">
                        Max Loan = Savings Balance × Credit Multiplier × Tenure Factor
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="font-semibold text-foreground mb-2">Credit Multipliers:</p>
                        <p className="text-muted-foreground">• 750-1000 score: 3.0×</p>
                        <p className="text-muted-foreground">• 600-749 score: 2.0×</p>
                        <p className="text-muted-foreground">• 500-599 score: 1.5×</p>
                        <p className="text-muted-foreground">• 400-499 score: 1.0×</p>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground mb-2">Tenure Factors:</p>
                        <p className="text-muted-foreground">• 5+ years: 1.2×</p>
                        <p className="text-muted-foreground">• 3-5 years: 1.1×</p>
                        <p className="text-muted-foreground">• 1-3 years: 1.0×</p>
                        <p className="text-muted-foreground">• Less than 1 year: 0.8×</p>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <p className="font-semibold text-foreground mb-2">Example Calculation:</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Member with ₦300,000 savings, 680 credit score, 2 years tenure:
                        <br />
                        <span className="font-mono text-foreground">₦300,000 × 2.0 × 1.0 = ₦600,000 maximum loan</span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <h4 className="text-xl font-semibold text-foreground mb-3">New Member Restrictions</h4>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Members in their first 6 months face additional protective limitations: maximum loan amount capped at
                ₦100,000 regardless of savings balance, mandatory guarantor requirement (senior member with 3+ years
                tenure), extended approval process with board interview, and restricted to personal/emergency loan types
                only. These measures ensure new members develop responsible patterns before accessing larger capital.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Continue with additional sections... */}

      <section className="container mx-auto px-4 py-12">
        <div className="flex gap-4 justify-between">
          <Button variant="outline" size="lg" asChild>
            <Link href="/member-savings">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Previous: Member & Savings
            </Link>
          </Button>
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary" asChild>
            <Link href="/admin-workflow">
              Next: Admin & Workflow
              <ArrowLeft className="ml-2 h-5 w-5 rotate-180" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
