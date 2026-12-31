"use client";

import { useEffect, useRef, useState } from "react";
import ResponsiveAppBar from "./components/appbar";
import Footer from "./components/footer";
import "../styles/default.css";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from "recharts";
import StripeMetricChart from "./products/mrrchurn";
import { grossVolumeData, financialData } from "./products/chartdatasets";
import Link from "next/link";
import styles from "../styles/executivecharts.module.css";

import {
  AutoModeRounded,
  HandshakeRounded,
  AdsClickRounded,
  InsertChartOutlinedRounded,
  RepeatRounded,
  LayersRounded,
} from "@mui/icons-material";

// ─── Stat counter hook ───────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1800, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return value;
}

// ─── Stat card ───────────────────────────────────────────────────────────────
function StatCard({
  value,
  suffix,
  label,
  delay,
  inView,
}: {
  value: number;
  suffix: string;
  label: string;
  delay: number;
  inView: boolean;
}) {
  const count = useCountUp(value, 1800, inView);
  return (
    <div className="ss-stat-card" style={{ animationDelay: `${delay}ms` }}>
      <span className="ss-stat-number">
        {count}
        {suffix}
      </span>
      <span className="ss-stat-label">{label}</span>
    </div>
  );
}

// ─── Feature cards (preserving exact ss-feature-card classes & icon colors) ──
function FeatureCard({
  title,
  description,
  delay,
}: {
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <div className="ss-feature-card" style={{ animationDelay: `${delay}ms` }}>
      <AdsClickRounded style={{ fontSize: "50px", paddingBottom: "10px", color: "#ca2a30" }} />
      <h3 className="ss-feature-title">{title}</h3>
      <p className="ss-feature-desc">{description}</p>
    </div>
  );
}

function TargetCard({
  title,
  description,
  delay,
}: {
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <div className="ss-feature-card" style={{ animationDelay: `${delay}ms` }}>
      <AutoModeRounded style={{ fontSize: "50px", paddingBottom: "10px", color: "#145235" }} />
      <h3 className="ss-feature-title">{title}</h3>
      <p className="ss-feature-desc">{description}</p>
    </div>
  );
}

function SalesCard({
  title,
  description,
  delay,
}: {
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <div className="ss-feature-card" style={{ animationDelay: `${delay}ms` }}>
      <HandshakeRounded style={{ fontSize: "50px", paddingBottom: "10px", color: "#1976d2" }} />
      <h3 className="ss-feature-title">{title}</h3>
      <p className="ss-feature-desc">{description}</p>
    </div>
  );
}

function RevCard({
  title,
  description,
  delay,
}: {
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <div className="ss-feature-card" style={{ animationDelay: `${delay}ms` }}>
      <InsertChartOutlinedRounded style={{ fontSize: "50px", paddingBottom: "10px", color: "#145235" }} />
      <h3 className="ss-feature-title">{title}</h3>
      <p className="ss-feature-desc">{description}</p>
    </div>
  );
}

function StackCard({
  title,
  description,
  delay,
}: {
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <div className="ss-feature-card" style={{ animationDelay: `${delay}ms` }}>
      <LayersRounded style={{ fontSize: "50px", paddingBottom: "10px" }} />
      <h3 className="ss-feature-title">{title}</h3>
      <p className="ss-feature-desc">{description}</p>
    </div>
  );
}

function GrowthCard({
  title,
  description,
  delay,
}: {
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <div className="ss-feature-card" style={{ animationDelay: `${delay}ms` }}>
      <RepeatRounded style={{ fontSize: "50px", paddingBottom: "10px", color: "#1976d2" }} />
      <h3 className="ss-feature-title">{title}</h3>
      <p className="ss-feature-desc">{description}</p>
    </div>
  );
}

const pillars = [
  {
    title: "SaaS Solutions",
    description:
      "Executive views for net profit margins, EBIT, Debt-to-Equity, MRR & Churn, and GraphQL DataGrid queries.",
    href: "/products",
    pricingHref: "/pricing?tab=saas&plan=pro",
  },
  {
    title: "Contextual Intelligence",
    description:
      "REST News API and Weather APIs (live radar and 7-day forecasts) layered onto internal metrics.",
    href: "/news",
    pricingHref: "/pricing?tab=contextual-intelligence&plan=api-pro",
  },
  {
    title: "Agency Services",
    description:
      "Setup Sprints, RevOps Retainers, and Growth Partner execution with dedicated account reps.",
    href: "/products/services",
    pricingHref: "/pricing?tab=agency-services&plan=revops-retainer",
  },
];

// ─── Main component ──────────────────────────────────────────────────────────
export default function Home() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsInView, setStatsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ResponsiveAppBar />

      <main>
        {/* ── HERO ──────────────────────────────────────────────────── */}
        <section className="ss-hero">
          <div className="ss-hero-inner">
            <div className="ss-badge">
              <span className="ss-badge-dot" />
              SaaS Analytics · Contextual Intelligence · Agency Services
            </div>

            <h1 className="ss-hero-title">
              Scale Smarter.<br />
              Grow <span className="ss-accent-word">Predictably</span>
            </h1>

            <h2 className="ss-hero-tagline">
              SaaSy Solutions pairs executive financial analytics with external market context
              and RevOps execution—helping B2B teams turn raw metrics into confident decisions.
            </h2>

            <div className="ss-hero-cta">
              <Link href="/pricing">
                <button className="ss-cta-btn">
                  Compare Plans →
                </button>
              </Link>
              <Link href="/products">
                <button className="ss-btn-ghost">
                  Explore SaaS Solutions
                </button>
              </Link>
            </div>

            <div className={styles.grid} style={{ marginTop: "40px" }}>
              <div className={styles.card}>
                <p className={styles.cardTitle}>Gross Volume</p>
                <StripeMetricChart data={grossVolumeData} isCurrency={true} />
              </div>

              <div className={styles.card}>
                <p className={styles.cardTitle}>Revenue vs Net Profit ($)</p>
                <ResponsiveContainer width="100%" height={400} style={{ padding: "20px" }}>
                  <LineChart data={financialData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="revenue" stroke="#3498db" strokeWidth={4} />
                    <Line type="monotone" dataKey="netProfit" stroke="#2ecc71" strokeWidth={4} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS ─────────────────────────────────────────────────── */}
        <div className="ss-stats" ref={statsRef}>
          <div className="ss-stats-inner">
            <StatCard value={300} suffix="+" label="B2B Clients Scaled" delay={0} inView={statsInView} />
            <StatCard value={47} suffix="%" label="Avg. CAC Reduction" delay={100} inView={statsInView} />
            <StatCard value={3} suffix="×" label="Pipeline Velocity Lift" delay={200} inView={statsInView} />
            <StatCard value={98} suffix="%" label="Client Retention Rate" delay={300} inView={statsInView} />
          </div>
        </div>

        {/* ── FEATURES & PILLARS ────────────────────────────────────── */}
        <section className="ss-section ss-features-section">
          <div className="ss-section-inner">
            <span className="ss-eyebrow">What We Offer</span>
            <h3 className="ss-section-title">
              Three Pillars Built for B2B Operators
            </h3>
            <div className="ss-divider" />
            <p className="ss-section-sub">
              Start with self-serve financial dashboards, layer on News and Weather APIs, or add
              hands-on Setup Sprints and RevOps retainers.
            </p>

            <div className="ss-features-grid" style={{ marginBottom: "36px" }}>
              {pillars.map((pillar, idx) => (
                <div key={pillar.title} className="ss-feature-card" style={{ animationDelay: `${idx * 80}ms` }}>
                  <h3 className="ss-feature-title">{pillar.title}</h3>
                  <p className="ss-feature-desc" style={{ marginBottom: "14px" }}>
                    {pillar.description}
                  </p>
                  <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                    <Link href={pillar.href} style={{ fontWeight: 600, color: "#046531" }}>
                      Explore →
                    </Link>
                    <Link href={pillar.pricingHref} style={{ fontWeight: 600, color: "#046531" }}>
                      Pricing
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="ss-features-grid">
              <SalesCard
                title="RevOps & Account Alignment"
                description="Dedicated reps (Erica, Zara, Rick, Josie) help scope tiers, manage renewals, and run monthly audits."
                delay={160}
              />
              <FeatureCard
                title="Contextual Intelligence APIs"
                description="Combine global headlines and weather.gov radar/7-day forecasts with demand modeling."
                delay={0}
              />
              <TargetCard
                title="48-Hour Setup Sprints"
                description="Fast onboarding for workspaces, API keys, and reporting pipelines without heavy lift."
                delay={80}
              />
              <RevCard
                title="Executive Financial Views"
                description="Track net profit margins, 6-month revenue, EBIT, Debt-to-Equity, and MRR & Churn."
                delay={240}
              />
              <StackCard
                title="GraphQL DataGrid"
                description="Query structured records and export filtered views alongside existing CRM and billing stacks."
                delay={320}
              />
              <GrowthCard
                title="Growth Partner Execution"
                description="Ongoing RevOps retainers and social/outbound support—or ask the assistant or visit About Us for a rep."
                delay={400}
              />
            </div>
          </div>
        </section>

        {/* ── BOTTOM CTA ────────────────────────────────────────────── */}
        <section className="ss-cta-section">
          <div className="ss-cta-inner">
            <p className="ss-cta-title">
              Ready to Build Predictable Revenue?
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact">
                <button className="ss-cta-btn">
                  Talk to Our Team →
                </button>
              </Link>
              <Link href="/about">
                <button className="ss-btn-ghost">
                  Meet the Team
                </button>
              </Link>
            </div>
            <p style={{ marginTop: "14px", fontSize: "0.875rem", opacity: 0.9 }}>
              Portfolio demo: plans and pricing on <Link href="/pricing">Pricing</Link> are sample only.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}