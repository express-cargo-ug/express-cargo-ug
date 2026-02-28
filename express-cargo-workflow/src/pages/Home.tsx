import { useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  Headset,
  Plane,
  ShieldCheck,
  Truck,
  MapPinned,
  Building2,
} from "lucide-react";

import heroImg from "@/assets/hero.png";
import routeImg from "@/assets/dubai_uganda_route.png";
import textureImg from "@/assets/airwaybill_texture.png";
import deliveryImg from "@/assets/kampala_delivery_scene.png";

interface HomeProps {
  targetSection?: string;
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home({ targetSection }: HomeProps) {
  useEffect(() => {
    if (targetSection) {
      setTimeout(() => {
        document.getElementById(targetSection)?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  }, [targetSection]);

  const nav = useMemo(
    () => [
      { id: "overview", label: "Overview" },
      { id: "workflow", label: "Workflow" },
      { id: "controls", label: "Controls" },
      { id: "support", label: "Support" },
    ],
    []
  );

  return (
    <div className="min-h-screen">
      {/* Top Nav */}
      <div className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <button
            onClick={() => scrollToId("top")}
            className="group flex items-center gap-2 text-left"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground stamp">
              <Plane className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <div className="font-semibold airway-dash">Express Cargo UG</div>
              <div className="text-xs text-muted-foreground">Operational Workflow</div>
            </div>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                className="rounded-full"
                onClick={() => scrollToId(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button
              className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={() => scrollToId("cta")}
            >
              Request Partnership <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Warehouse logistics" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/65 to-primary/20" />
          <div
            className="absolute inset-0 opacity-[0.18] mix-blend-soft-light"
            style={{ backgroundImage: `url(${textureImg})`, backgroundSize: "cover" }}
            aria-hidden
          />
          <div className="absolute inset-0 grain" aria-hidden />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <Badge className="bg-accent text-accent-foreground">Dubai → Uganda</Badge>
            <h1 className="mt-5 text-4xl md:text-6xl font-extrabold tracking-tight text-primary-foreground airway-dash">
              End-to-End Operational Workflow
            </h1>
            <p className="mt-5 text-base md:text-lg text-primary-foreground/85">
              A single-page, client-ready view of how Express Cargo UG sources in Dubai, consolidates,
              ships by air, clears customs, and delivers securely in Kampala — with support policies
              that protect customer trust.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                variant="secondary"
                className="rounded-full bg-background/15 text-primary-foreground border border-primary-foreground/20 hover:bg-background/20"
                onClick={() => scrollToId("workflow")}
              >
                View the Workflow
              </Button>
              <Button
                className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => scrollToId("controls")}
              >
                Security Controls
              </Button>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <Card className="bg-background/10 text-primary-foreground border-primary-foreground/15 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck className="h-4 w-4" /> Secure Handling
                </div>
                <div className="mt-1 text-xs text-primary-foreground/80">
                  Packaging + verification steps designed for high-value electronics.
                </div>
              </Card>
              <Card className="bg-background/10 text-primary-foreground border-primary-foreground/15 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Clock className="h-4 w-4" /> Fast Transit
                </div>
                <div className="mt-1 text-xs text-primary-foreground/80">
                  Target transit: <span className="font-semibold">3–5 business days</span> (air freight).
                </div>
              </Card>
              <Card className="bg-background/10 text-primary-foreground border-primary-foreground/15 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <BadgeCheck className="h-4 w-4" /> Transparent Policies
                </div>
                <div className="mt-1 text-xs text-primary-foreground/80">
                  Claims windows, returns, and support channels defined.
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-extrabold">What this page is</h2>
            <p className="mt-3 text-muted-foreground">
              A practical SOP-style overview for clients, partners, and internal staff — showing how
              orders move from procurement in Dubai to secure delivery in Uganda.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Card className="p-5 stamp">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Badge className="bg-primary text-primary-foreground">Value</Badge>
                  Core propositions
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                  <li className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>
                      <strong>Integrity:</strong> authenticity and transparency in every transaction
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>
                      <strong>Speed:</strong> optimized air routes between Dubai and Kampala
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>
                      <strong>Customer-centricity:</strong> workflows built around stakeholder needs
                    </span>
                  </li>
                </ul>
              </Card>

              <Card className="p-5 stamp">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Badge className="bg-accent text-accent-foreground">Scope</Badge>
                  Dubai → Entebbe → Kampala
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Covers procurement, consolidation, air freight, customs, distribution, last-mile delivery,
                  and post-delivery support policies.
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm">
                  <MapPinned className="h-4 w-4 text-accent" />
                  <span className="font-semibold">Corridor:</span> Dubai ↔ Uganda
                </div>
              </Card>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="overflow-hidden stamp">
              <div className="relative">
                <img
                  src={routeImg}
                  alt="Stylized route between Dubai and Uganda"
                  className="h-64 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-background/80 px-3 py-1 text-xs text-foreground backdrop-blur">
                    <Plane className="h-3.5 w-3.5 text-accent" />
                    Air freight corridor + customs handling
                  </div>
                </div>
              </div>
              <div className="p-5">
                <div className="text-sm font-semibold">High-level flow</div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Procurement → Dubai hub processing → Air freight & customs → Kampala distribution → Pickup / last mile
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Separator />

      {/* Workflow */}
      <section id="workflow" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold">The full operational workflow</h2>
            <p className="mt-3 text-muted-foreground">
              Each stage below includes the purpose, the core actions, and the control points that protect speed and trust.
            </p>
          </div>
          <Badge className="w-fit bg-secondary text-secondary-foreground">SOP Summary</Badge>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="p-6 stamp">
            <div className="flex items-start gap-3">
              <div className="mt-1 grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold">1) Procurement & Sourcing (Dubai)</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Items are sourced responsibly from verified suppliers and checked for authenticity before entering the logistics chain.
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-2 text-sm">
              <li>• Catalog browsing (curated electronics + luxury items)</li>
              <li>• Secure order placement via the platform</li>
              <li>• Verified sourcing from authorized distributors</li>
              <li>• Multi-point authenticity verification at purchase</li>
            </ul>
          </Card>

          <Card className="p-6 stamp">
            <div className="flex items-start gap-3">
              <div className="mt-1 grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold">2) Dubai Logistics Processing (Hub)</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Consolidation hub procedures convert individual purchases into flight-ready cargo.
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-2 text-sm">
              <li>• Receiving & reconciliation (scan + match to orders)</li>
              <li>• Technical condition inspection (visual + functional)</li>
              <li>• Protective repackaging (anti-static, shock-absorbent)</li>
              <li>• Unique AWB tracking generation for customer visibility</li>
            </ul>
          </Card>

          <Card className="p-6 stamp">
            <div className="flex items-start gap-3">
              <div className="mt-1 grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Plane className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold">3) International Shipping & Customs</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  High-frequency air freight schedules plus compliance-first customs handling.
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-2 text-sm">
              <li>• Flight scheduling to Entebbe International Airport (EBB)</li>
              <li>• Export/import documentation (invoice, origin, etc.)</li>
              <li>• Transit target: <strong>3–5 business days</strong> (tracked via AWB)</li>
              <li>• Customs clearance handled by agents for full compliance</li>
            </ul>
          </Card>

          <Card className="overflow-hidden stamp">
            <div className="relative">
              <img src={deliveryImg} alt="Delivery handoff" className="h-56 w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/25 to-transparent" />
              <div className="absolute bottom-3 left-3">
                <Badge className="bg-accent text-accent-foreground">Kampala</Badge>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-extrabold">4) Arrival & Last-Mile Delivery</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                From airport release to customer handoff — with identity verification and optional doorstep delivery.
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                <li>• Automated arrival notification (SMS/Email)</li>
                <li>• Secure hub pickup with identity verification</li>
                <li>• Optional last-mile delivery across Kampala + surrounding areas</li>
              </ul>
            </div>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Controls */}
      <section id="controls" className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-extrabold">Operational controls</h2>
            <p className="mt-3 text-muted-foreground">
              Controls that protect authenticity, condition, compliance, and customer confidence.
            </p>

            <div className="mt-6 space-y-3">
              <Card className="p-5 stamp">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck className="h-4 w-4 text-accent" /> Authenticity checks
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Multi-point verification at purchase to reduce counterfeit risk.
                </p>
              </Card>
              <Card className="p-5 stamp">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Truck className="h-4 w-4 text-accent" /> Packaging standards
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Anti-static and shock-absorbent packaging for high-value electronics.
                </p>
              </Card>
              <Card className="p-5 stamp">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Plane className="h-4 w-4 text-accent" /> Compliance documentation
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Export/import documents prepared before dispatch to reduce clearance delays.
                </p>
              </Card>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="p-6 stamp">
              <h3 className="text-xl font-extrabold">Common questions (operational)</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                The answers below reflect the policies and process statements used in the operational workflow.
              </p>

              <div className="mt-6">
                <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>How do customers track shipments?</AccordionTrigger>
                    <AccordionContent>
                      Every package is assigned a unique Airway Bill (AWB) number during Dubai hub processing.
                      Customers monitor progress using that AWB reference.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>What is the expected transit time?</AccordionTrigger>
                    <AccordionContent>
                      Estimated air-freight transit time is <strong>3–5 business days</strong>, subject to flight availability
                      and customs clearance timelines.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>What happens at pickup?</AccordionTrigger>
                    <AccordionContent>
                      Secure hub pickup requires identity verification. Customers can also request last-mile delivery
                      across Kampala and nearby regions.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Separator />

      {/* Support */}
      <section id="support" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold">Customer support & policies</h2>
            <p className="mt-3 text-muted-foreground">
              The policy layer that keeps customer trust intact after delivery.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Headset className="h-4 w-4 text-accent" />
            <span className="text-sm font-semibold">Support framework</span>
          </div>
        </div>

        <Card className="mt-8 overflow-hidden stamp">
          <div className="grid gap-0 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-64">
                <img src={textureImg} alt="Paper texture" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/55 to-primary/10" />
                <div className="absolute inset-0 grain" />
                <div className="relative p-6 text-primary-foreground">
                  <Badge className="bg-accent text-accent-foreground">Policy summary</Badge>
                  <h3 className="mt-4 text-2xl font-extrabold">Defined commitments</h3>
                  <p className="mt-2 text-sm text-primary-foreground/85">
                    Support channels, claims windows, and return rules are stated clearly to reduce ambiguity.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 p-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[180px]">Category</TableHead>
                    <TableHead>Policy detail</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-semibold">Support channels</TableCell>
                    <TableCell>24/7 WhatsApp support, Email, and Phone helpdesk.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-semibold">Claims process</TableCell>
                    <TableCell>Shipping damages must be reported within 24 hours of receipt with photo evidence.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-semibold">Returns/refunds</TableCell>
                    <TableCell>Full refund or replacement for items with verifiable manufacturing defects.</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-semibold">Satisfaction</TableCell>
                    <TableCell>100% satisfaction guarantee; issues are resolved with priority.</TableCell>
                  </TableRow>
                </TableBody>
              </Table>

              <div className="mt-6 rounded-2xl border border-border/70 bg-secondary p-5">
                <div className="text-sm font-semibold">Statement</div>
                <p className="mt-2 text-sm text-muted-foreground">
                  “Express Cargo UG is more than a shipping company; we are your local partner in a global marketplace,
                  committed to bringing the best of Dubai to your doorstep with speed and security.”
                </p>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* CTA */}
      <section id="cta" className="mx-auto max-w-6xl px-4 pb-16">
        <Card className="relative overflow-hidden p-8 md:p-10 stamp">
          <div className="absolute inset-0">
            <img src={textureImg} alt="" className="h-full w-full object-cover opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/60" />
          </div>
          <div className="relative">
            <h2 className="text-3xl font-extrabold">Ready to operationalize Dubai → Uganda shipping?</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Use this workflow as a baseline SOP. We can tailor SLA timelines, roles, and compliance steps to your
              shipment categories (electronics, accessories, bulk cargo).
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-full bg-primary text-primary-foreground" onClick={() => scrollToId("top")}>
                Back to top
              </Button>
              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => window.open("https://github.com/express-cargo-ug/express-cargo-ug", "_blank")}
              >
                View GitHub Repo
              </Button>
            </div>
          </div>
        </Card>
      </section>

      <footer className="border-t border-border/70 bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div>
            <span className="font-semibold text-foreground">Express Cargo UG</span> — Operational Workflow
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <button className="hover:text-foreground" onClick={() => scrollToId("workflow")}>Workflow</button>
            <button className="hover:text-foreground" onClick={() => scrollToId("support")}>Policies</button>
            <a className="hover:text-foreground" href="https://sparkling-croissant-04d9d3.netlify.app" target="_blank" rel="noreferrer">
              Live Store Demo
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
