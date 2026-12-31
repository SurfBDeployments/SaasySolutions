"use client"

import '../../../styles/default.css';
import ResponsiveAppBar from '../../components/appbar';
import Footer from '../../components/footer';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import { RouteTabs, type NavTabItem } from '../../components/route-tabs';
import { Check, ArrowRight, Layers, Users, Sparkles } from 'lucide-react';

const productTabs: NavTabItem[] = [
  { label: 'SaaS Solutions', href: '/products' },
  { label: 'Contextual Intelligence', href: '/news' },
  { label: 'Agency Services', href: '/products/services' },
];

type ServiceTier = {
  name: string;
  price: string;
  cadence: string;
  bestFor: string;
  highlight?: boolean;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
};

const agencyTiers: ServiceTier[] = [
  {
    name: 'Setup Sprint',
    price: '$750',
    cadence: 'one-time',
    bestFor: 'Best for one-time 48-hour onboarding and data source connections.',
    deliverables: [
      '48-hour setup of your SaaS Executive View',
      'Integration with up to 2 data sources (Stripe, QuickBooks, or Xero)',
      'Custom configuration of your GraphQL DataGrid',
      '1-hour team training & handoff call',
    ],
    ctaLabel: 'Book setup',
    ctaHref: '/pricing?tab=agency-services&plan=setup-sprint',
  },
  {
    name: 'RevOps Retainer',
    price: '$1,500',
    cadence: '/ month',
    bestFor: 'Best for ongoing monthly reporting, audits, and executive decks.',
    highlight: true,
    deliverables: [
      'Includes SaaS Enterprise & Contextual Intelligence licenses',
      'Monthly audit of MRR & Churn, Budget Variance, and EBIT ratios',
      'Custom executive summary deck for leadership',
      'Dedicated Account Manager & Slack/email access',
    ],
    ctaLabel: 'Start retainer',
    ctaHref: '/pricing?tab=agency-services&plan=revops-retainer',
  },
  {
    name: 'Growth Partner',
    price: 'Custom',
    cadence: ', from $3,500 / mo',
    bestFor: 'Best for full-stack outbound sales, social media, and custom pipelines.',
    deliverables: [
      'Everything in RevOps Retainer',
      'Outbound B2B sales support & pipeline management',
      'B2B LinkedIn & brand thought leadership',
      'Custom API pipelines & dedicated Tech Manager support',
    ],
    ctaLabel: 'Contact sales',
    ctaHref: '/pricing?tab=agency-services&plan=growth-partner',
  },
];

const teamCapabilities = [
  {
    icon: Layers,
    role: 'Tech Manager',
    summary: 'Connects accounting & billing feeds, tunes GraphQL DataGrid queries, and maintains News/Weather API overlays.',
  },
  {
    icon: Users,
    role: 'Account & Client Managers',
    summary: 'Runs monthly MRR, Churn, Budget Variance, and EBIT reviews so leadership gets clear decisions instead of raw spreadsheets.',
  },
  {
    icon: Sparkles,
    role: 'Sales & Social Media Team',
    summary: 'Turns financial and market context into outbound B2B pipeline, LinkedIn thought leadership, and customer retention plays.',
  },
];

export default function AgencyServicesPage() {
  return (
    <>
      <ResponsiveAppBar />

      <article>
        <div className="max-w-7xl mx-auto">
          <div className="maincontent">
            <p className="eyebrow">Products</p>
            <h1
              className="max-w-m text-4xl font-semibold leading-10 tracking-wider text-black dark:text-cyan-800"
              style={{ textAlign: 'left' }}
            >
              Agency Services
            </h1>
            <Typography
              variant="h6"
              component="p"
              sx={{ color: 'text.secondary', mt: 2, mb: 3, fontWeight: 400 }}
            >
              Best for teams that want the SaaSy crew to handle onboarding, RevOps, and growth
              execution—pairing net profit margins, 6-month revenue, EBIT, Debt-to-Equity, MRR/Churn,
              and GraphQL DataGrid reporting with external market signals.
            </Typography>
            <RouteTabs
              items={productTabs}
              value={3}
              ariaLabel="Products and services sections"
            />


            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 5 }}>
              <Button
                component={Link}
                href="/pricing?tab=agency-services&plan=api-pro"
                variant="contained"
                endIcon={<ArrowRight size={16} />}
                sx={{
                  backgroundColor: '#046531',
                  '&:hover': { backgroundColor: '#155e75' },
                }}
              >
                View Agency Pricing
              </Button>
              <Button
                component={Link}
                href="/products"
                variant="outlined"
                sx={{ borderColor: '#046531', color: '#046531' }}
              >
                Explore Executive Dashboards
              </Button>
            </Box>

            <Grid container spacing={{ xs: 2, md: 3 }} sx={{ mb: 5 }}>
              {agencyTiers.map((tier) => (
                <Grid key={tier.name} size={{ xs: 12, md: 4 }}>
                  <Card
                    variant="outlined"
                    sx={{
                      height: '100%',
                      borderColor: tier.highlight ? '#046531' : 'divider',
                      borderWidth: tier.highlight ? 2 : 1,
                      backgroundColor: tier.highlight
                        ? 'rgba(14, 116, 144, 0.04)'
                        : 'background.paper',
                    }}
                  >
                    <CardContent
                      sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 1,
                          mb: 1,
                        }}
                      >
                        <Typography variant="h5" component="h3">
                          {tier.name}
                        </Typography>
                        {tier.highlight && (
                          <Chip
                            label="Most Popular"
                            size="small"
                            sx={{
                              backgroundColor: '#046531',
                              color: '#fff',
                              fontWeight: 600,
                            }}
                          />
                        )}
                      </Box>

                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                        {tier.bestFor}
                      </Typography>

                      <Typography variant="h4" component="p">
                        {tier.price}
                        <Typography component="span" sx={{ color: 'text.secondary', fontSize: '1rem' }}>
                          {' '}
                          {tier.cadence}
                        </Typography>
                      </Typography>

                      <ul style={{ listStyle: 'none', padding: 0, marginTop: 20, marginBottom: 24, flexGrow: 1 }}>
                        {tier.deliverables.map((item) => (
                          <li
                            key={item}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: 8,
                              marginBottom: 10,
                            }}
                          >
                            <Check
                              size={18}
                              aria-hidden="true"
                              style={{ flexShrink: 0, color: '#046531', marginTop: 2 }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <Button
                        fullWidth
                        component={Link}
                        href={tier.ctaHref}
                        variant={tier.highlight ? 'contained' : 'outlined'}
                        sx={
                          tier.highlight
                            ? {
                              backgroundColor: '#046531',
                              '&:hover': { backgroundColor: '#155e75' },
                            }
                            : {
                              borderColor: '#046531',
                              color: '#046531',
                            }
                        }
                      >
                        {tier.ctaLabel}
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Typography variant="h5" component="h3" sx={{ mb: 2, fontWeight: 600 }}>
              How Our Team Delivers
            </Typography>

            <Grid container spacing={{ xs: 2, md: 3 }}>
              {teamCapabilities.map((cap) => {
                const Icon = cap.icon;
                return (
                  <Grid key={cap.role} size={{ xs: 12, md: 4 }}>
                    <Card variant="outlined" sx={{ height: '100%' }}>
                      <CardContent sx={{ p: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                          <Icon size={20} color="#046531" aria-hidden="true" />
                          <Typography variant="h6" component="h4">
                            {cap.role}
                          </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {cap.summary}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>

            <p style={{ textAlign: 'center', marginTop: 32 }}>
              Demo services &amp; pricing, nothing is for sale.
            </p>
          </div>
        </div>
      </article>

      <Footer />
    </>
  );
}