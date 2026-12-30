"use client"

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import '../../styles/default.css';
import ResponsiveAppBar from '../components/appbar';
import Footer from '../components/footer';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import { Check } from 'lucide-react';

type Plan = {
  id: string;
  name: string;
  bestFor: string;
  monthly: string;
  yearly: string;
  cta: string;
  features: string[];
};

type PricingTab = {
  id: string;
  label: string;
  subtitle: string;
  defaultPlanId: string;
  plans: Plan[];
};

const pricingTabs: PricingTab[] = [
  {
    id: 'saas',
    label: 'SaaS Solutions',
    subtitle: 'Best for founders, CFOs, and growing teams who want plug-and-play analytics.',
    defaultPlanId: 'pro',
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        bestFor: 'Best for solo founders evaluating the Executive View sandbox.',
        monthly: '$0',
        yearly: '$0',
        cta: 'Start for free',
        features: [
          'Access to interactive Executive View sandbox (sample data)',
          'Core Financials overview (Revenue vs. Net Profit)',
          '1 user seat',
          'Community & documentation support',
        ],
      },
      {
        id: 'pro',
        name: 'Pro',
        bestFor: 'Best for growing SaaS and SMB teams needing live financial tracking.',
        monthly: '$29',
        yearly: '$300',
        cta: 'Buy this plan',
        features: [
          'Everything in Starter, plus live data connections',
          'Full dashboard suite: Solvency & EBIT, Budget Variance, and MRR & Churn',
          'Automated monthly PDF / CSV executive exports',
          'Up to 5 user seats & email support',
        ],
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        bestFor: 'Best for multi-team operations and developers querying custom grids.',
        monthly: '$79',
        yearly: '$750',
        cta: 'Buy this plan',
        features: [
          'Everything in Pro',
          'Full GraphQL DataGrid access & custom query endpoints',
          'Unlimited user seats & role-based permissions',
          'Priority support & custom metric alerts',
        ],
      },
    ],
  },
  {
    id: 'contextual-intelligence',
    label: 'Contextual Intelligence',
    subtitle: 'Best for developers, analysts, and businesses layering external market signals onto internal metrics.',
    defaultPlanId: 'api-pro',
    plans: [
      {
        id: 'api-starter',
        name: 'API Starter',
        bestFor: 'Best for testing a single News or Weather feed in prototypes.',
        monthly: '$0',
        yearly: '$0',
        cta: 'Start for free',
        features: [
          'Choice of 1 API: Market Signals (News) or Demand Drivers (Weather)',
          'Up to 1,000 API calls / month',
          'Standard JSON responses',
          'Basic API key management',
        ],
      },
      {
        id: 'api-pro',
        name: 'API Pro',
        bestFor: 'Best for production apps and analysts correlating 90-day trends.',
        monthly: '$19',
        yearly: '$190',
        cta: 'Buy this plan',
        features: [
          'Both APIs included: News API + Weather API',
          'Up to 50,000 API calls / month',
          'Historical data lookup (last 90 days)',
          'Email alerts for rate limits & uptime',
        ],
      },
      {
        id: 'api-enterprise',
        name: 'API Enterprise',
        bestFor: 'Best for high-volume intelligence overlaid directly onto financial charts.',
        monthly: '$49',
        yearly: '$490',
        cta: 'Buy this plan',
        features: [
          'Everything in API Pro',
          'Up to 250,000 API calls / month (+$10 per extra 10k calls)',
          'Direct dashboard overlay (sync News & Weather onto financial charts)',
          'Webhook triggers & dedicated SLA',
        ],
      },
    ],
  },
  {
    id: 'agency-services',
    label: 'Agency Services',
    subtitle: 'Best for teams that want the SaaSy crew to handle onboarding, RevOps, and growth execution.',
    defaultPlanId: 'revops-retainer',
    plans: [
      {
        id: 'setup-sprint',
        name: 'Setup Sprint',
        bestFor: 'Best for one-time 48-hour onboarding and data source connections.',
        monthly: '$750',
        yearly: 'One-time',
        cta: 'Book setup',
        features: [
          '48-hour setup of your SaaS Executive View',
          'Integration with up to 2 data sources (Stripe, QuickBooks, or Xero)',
          'Custom configuration of your GraphQL DataGrid',
          '1-hour team training & handoff call',
        ],
      },
      {
        id: 'revops-retainer',
        name: 'RevOps Retainer',
        bestFor: 'Best for ongoing monthly reporting, audits, and executive decks.',
        monthly: '$1,500',
        yearly: '$15,000',
        cta: 'Start retainer',
        features: [
          'Includes SaaS Enterprise & Contextual Intelligence licenses',
          'Monthly audit of MRR & Churn, Budget Variance, and EBIT ratios',
          'Custom executive summary deck for leadership',
          'Dedicated Account Manager & Slack/email access',
        ],
      },
      {
        id: 'growth-partner',
        name: 'Growth Partner',
        bestFor: 'Best for full-stack outbound sales, social media, and custom pipelines.',
        monthly: 'Custom',
        yearly: 'From $3,500/mo',
        cta: 'Contact sales',
        features: [
          'Everything in RevOps Retainer',
          'Outbound B2B sales support & pipeline management',
          'B2B LinkedIn & brand thought leadership',
          'Custom API pipelines & dedicated Tech Manager support',
        ],
      },
    ],
  },
];

function PricingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const tabParam = searchParams.get('tab');
  const planParam = searchParams.get('plan');

  const initialTabIndex = Math.max(
    0,
    pricingTabs.findIndex((t) => t.id === tabParam)
  );

  const [activeTab, setActiveTab] = useState(initialTabIndex);
  const [selectedPlanByTab, setSelectedPlanByTab] = useState<Record<string, string>>({
    saas: 'pro',
    'contextual-intelligence': 'api-pro',
    'agency-services': 'revops-retainer',
  });

  useEffect(() => {
    const tabIdx = pricingTabs.findIndex((t) => t.id === tabParam);
    if (tabIdx !== -1) {
      setActiveTab(tabIdx);
      const tabObj = pricingTabs[tabIdx];
      if (planParam && tabObj.plans.some((p) => p.id === planParam)) {
        setSelectedPlanByTab((prev) => ({ ...prev, [tabObj.id]: planParam }));
      }
    }
  }, [tabParam, planParam]);

  const currentTab = pricingTabs[activeTab];
  const selectedPlanId = selectedPlanByTab[currentTab.id] ?? currentTab.defaultPlanId;

  const handleTabChange = (nextIndex: number) => {
    setActiveTab(nextIndex);
    const nextTab = pricingTabs[nextIndex];
    const nextPlan = selectedPlanByTab[nextTab.id] ?? nextTab.defaultPlanId;
    router.replace(`/pricing?tab=${nextTab.id}&plan=${nextPlan}`, { scroll: false });
  };

  const handleSelectPlan = (planId: string) => {
    setSelectedPlanByTab((prev) => ({ ...prev, [currentTab.id]: planId }));
    router.replace(`/pricing?tab=${currentTab.id}&plan=${planId}`, { scroll: false });
  };

  return (
    <article>
      <div className="max-w-7xl mx-auto">
        <div className="maincontent">
          <h1
            className="text-4xl font-semibold leading-10 tracking-wider text-black dark:text-cyan-800"
            style={{ textAlign: 'left' }}
          >
            Pricing
          </h1>

          <Box sx={{ borderBottom: 1, borderColor: 'divider', mt: 2, mb: 3 }}>
            <Tabs
              value={activeTab}
              onChange={(_, newValue) => handleTabChange(newValue)}
              aria-label="Pricing tiers by business area"
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                '& .MuiTabs-indicator': { backgroundColor: '#0e7490', height: 2.5 },
                '& .MuiTab-root.Mui-selected': { color: '#0e7490', fontWeight: 600 },
              }}
            >
              {pricingTabs.map((tab) => (
                <Tab key={tab.id} label={tab.label} />
              ))}
            </Tabs>
          </Box>

          <Typography
            variant="h6"
            component="p"
            sx={{ color: 'text.secondary', mb: 3, fontWeight: 400 }}
          >
            {currentTab.subtitle}
          </Typography>

          <Grid container spacing={{ xs: 2, md: 3 }}>
            {currentTab.plans.map((plan) => {
              const isSelected = selectedPlanId === plan.id;

              return (
                <Grid key={plan.id} size={{ xs: 12, md: 4 }}>
                  <Card
                    variant="outlined"
                    onClick={() => handleSelectPlan(plan.id)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectPlan(plan.id);
                      }
                    }}
                    sx={{
                      height: '100%',
                      cursor: 'pointer',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease',
                      borderColor: isSelected ? '#0e7490' : 'divider',
                      borderWidth: isSelected ? 2 : 1,
                      backgroundColor: isSelected ? 'rgba(14, 116, 144, 0.04)' : 'background.paper',
                      boxShadow: isSelected ? '0 0 0 1px #0e7490' : 'none',
                      '&:hover': { borderColor: '#0e7490' },
                    }}
                  >
                    <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                      <Typography variant="h5" component="h3" gutterBottom>
                        {plan.name}
                      </Typography>

                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                        {plan.bestFor}
                      </Typography>

                      <Typography variant="h4" component="p">
                        {plan.monthly}
                        {plan.monthly !== 'Custom' && (
                          <Typography component="span" sx={{ color: 'text.secondary' }}>
                            {' '}
                            / month
                          </Typography>
                        )}
                      </Typography>

                      <Typography sx={{ color: 'text.secondary', mb: 3 }}>
                        {plan.yearly === 'One-time' || plan.yearly.startsWith('From')
                          ? plan.yearly
                          : `or ${plan.yearly} / year`}
                      </Typography>

                      <Button
                        fullWidth
                        variant={isSelected ? 'contained' : 'outlined'}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectPlan(plan.id);
                        }}
                        sx={{
                          mb: 2,
                          ...(isSelected
                            ? {
                              backgroundColor: '#0e7490',
                              '&:hover': { backgroundColor: '#155e75' },
                            }
                            : {
                              borderColor: '#0e7490',
                              color: '#0e7490',
                            }),
                        }}
                      >
                        {plan.cta}
                      </Button>

                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: 8,
                              marginBottom: 8,
                            }}
                          >
                            <Check
                              size={18}
                              aria-hidden="true"
                              style={{ flexShrink: 0, color: '#0e7490', marginTop: 2 }}
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          <p style={{ textAlign: 'center', marginTop: 24 }}>
            Demo pricing, nothing is for sale.
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Pricing() {
  return (
    <>
      <ResponsiveAppBar />
      <Suspense fallback={<div className="max-w-7xl mx-auto p-6">Loading pricing...</div>}>
        <PricingContent />
      </Suspense>
      <Footer />
    </>
  );
}