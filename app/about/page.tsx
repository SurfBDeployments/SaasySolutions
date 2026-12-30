"use client";

import '../../styles/default.css';
import ResponsiveAppBar from '../components/appbar';
import Footer from '../components/footer';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import { ArrowRight, Users } from 'lucide-react';

const valueCardBaseSx = {
  width: '100%',
  height: '100%',
  color: '#fff',
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.16)',
};

const offerings = [
  {
    title: 'SaaS Solutions',
    href: '/products',
    pricingHref: '/pricing?tab=saas&plan=pro',
    summary:
      'Executive financial dashboards covering net profit margins, 6-month revenue, EBIT, Debt-to-Equity, MRR & Churn, and GraphQL DataGrid access.',
  },
  {
    title: 'Contextual Intelligence',
    href: '/news',
    pricingHref: '/pricing?tab=contextual-intelligence&plan=api-pro',
    summary:
      'REST News API and Weather APIs (live radar and 7-day forecasts) for layering external market and demand signals onto internal metrics.',
  },
  {
    title: 'Agency Services',
    href: '/products/services',
    pricingHref: '/pricing?tab=agency-services&plan=revops-retainer',
    summary:
      'Hands-on Setup Sprints, RevOps Retainers, and Growth Partner execution for onboarding, audits, outbound sales, and custom pipelines.',
  },
];

export function Customer() {
  return (
    <Card sx={{ ...valueCardBaseSx, backgroundColor: '#1976d2' }}>
      <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 600 }}>
          Customer Focused
        </Typography>
        <Typography variant="body2" sx={{ color: '#fff', fontSize: '1rem' }}>
          Customers and relationships matter. We care deeply about the well-being and success of our
          employees, customers, and partners—building accessible analytics for teams across roles and
          backgrounds.
        </Typography>
      </CardContent>
    </Card>
  );
}

export function Ownership() {
  return (
    <Card sx={{ ...valueCardBaseSx, backgroundColor: '#046531' }}>
      <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 600 }}>
          Ownership
        </Typography>
        <Typography variant="body2" sx={{ color: '#fff', fontSize: '1rem' }}>
          We take ownership over everything we do—from live financial feeds and GraphQL queries to
          monthly audits. We skip unnecessary red tape and treat your operating goals as our own.
        </Typography>
      </CardContent>
    </Card>
  );
}

export function Results() {
  return (
    <Card sx={{ ...valueCardBaseSx, backgroundColor: '#414756' }}>
      <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 600 }}>
          Results-Driven
        </Typography>
        <Typography variant="body2" sx={{ color: '#fff', fontSize: '1rem' }}>
          Your goals go beyond acquisition. We pair internal ratios like EBIT and MRR/Churn with
          external market signals so every sprint and retainer focuses on measurable outcomes.
        </Typography>
      </CardContent>
    </Card>
  );
}

export function Revenue() {
  return (
    <Card sx={{ ...valueCardBaseSx, backgroundColor: '#c94669' }}>
      <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 600 }}>
          Growth and Revenue Focused
        </Typography>
        <Typography variant="body2" sx={{ color: '#fff', fontSize: '1rem' }}>
          Grow revenue faster with executive visibility, RevOps retainers, and outbound pipeline
          support—helping teams prioritize high-potential accounts and close deals with confidence.
        </Typography>
      </CardContent>
    </Card>
  );
}

interface TeamMember {
  image: string;
  title: string;
  name: string;
  role: string;
  focus: string;
  description: string;
  pricingHref: string;
}

const teamMembers: TeamMember[] = [
  {
    image: '/model-1.png',
    title: 'Erica - Sales Representative',
    name: 'Erica',
    role: 'Sales Representative',
    focus: 'SaaS & API Tier Scoping',
    description:
      'Meet Erica, a Sales Representative at SaaSy. Helps teams match Starter, Pro, Enterprise, and API plans to their reporting needs.',
    pricingHref: '/pricing?tab=saas&plan=pro',
  },
  {
    image: '/guymodel-1.png',
    title: 'Matt - Growth Marketing Manager',
    name: 'Matt',
    role: 'Growth Marketing Manager',
    focus: 'Growth Partner & Outbound',
    description:
      'Meet Matt, your Growth Marketing Manager at SaaSy. Leads B2B LinkedIn thought leadership and brand campaigns on Growth Partner engagements.',
    pricingHref: '/pricing?tab=agency-services&plan=growth-partner',
  },
  {
    image: '/guymodel-2.png',
    title: 'Rick - Account Manager',
    name: 'Rick',
    role: 'Account Manager',
    focus: 'RevOps Retainers',
    description:
      'Meet Rick, your Account Manager at SaaSy. Oversees ongoing retainer alignment, renewals, and leadership reporting cadences.',
    pricingHref: '/pricing?tab=agency-services&plan=revops-retainer',
  },
  {
    image: '/model-2.png',
    title: 'Josie - Client Manager',
    name: 'Josie',
    role: 'Client Manager',
    focus: 'Audits & Executive Decks',
    description:
      'Meet Josie, your Client Manager at SaaSy. Coordinates monthly MRR, Churn, Budget Variance, and EBIT reviews with your stakeholders.',
    pricingHref: '/pricing?tab=agency-services&plan=revops-retainer',
  },
  {
    image: '/model-3.png',
    title: 'Zara - Sales Representative',
    name: 'Zara',
    role: 'Sales Representative',
    focus: 'Custom & Multi-Team Plans',
    description:
      'Meet Zara, a Sales Representative at SaaSy. Guides multi-team organizations through Enterprise licensing and agency handoffs.',
    pricingHref: '/pricing?tab=saas&plan=enterprise',
  },
  {
    image: '/guymodel-3.png',
    title: 'Rajesh - Tech Manager',
    name: 'Rajesh',
    role: 'Tech Manager',
    focus: 'DataGrid & API Onboarding',
    description:
      'Meet Rajesh, your Tech Manager at SaaSy. Supports 48-hour Setup Sprints, GraphQL DataGrid queries, and News/Weather API integrations.',
    pricingHref: '/pricing?tab=contextual-intelligence&plan=api-pro',
  },
];

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <Card
      variant="outlined"
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardMedia
        sx={{
          height: { xs: 280, sm: 320 },
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
        }}
        image={member.image}
        title={member.title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: 600 }}>
          {member.name}
        </Typography>
        <Chip
          label={member.focus}
          size="small"
          sx={{
            mb: 1.5,
            backgroundColor: 'rgba(14, 116, 144, 0.1)',
            color: '#0e7490',
            fontWeight: 600,
          }}
        />
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.95rem' }}>
          {member.description}
        </Typography>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2, justifyContent: 'space-between' }}>
        <Button component={Link} href={member.pricingHref} size="small" sx={{ color: '#0e7490' }}>
          View Tier
        </Button>
        <Button component={Link} href="/contact" size="small" sx={{ color: '#0e7490' }}>
          Connect
        </Button>
      </CardActions>
    </Card>
  );
}

export function ResponsiveGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {teamMembers.map((member) => (
          <Grid key={member.name} size={{ xs: 12, sm: 6, md: 4 }}>
            <TeamCard member={member} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export function AboutGrid() {
  return (
    <Box sx={{ flexGrow: 1, mb: 4 }}>
      <Grid container spacing={{ xs: 2, sm: 3 }}>
        {[Customer, Ownership, Results, Revenue].map((Component, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Component />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default function Home() {
  return (
    <>
      <ResponsiveAppBar />

      <article>
        <div className="max-w-7xl mx-auto">
          <div className="maincontent">
            <Typography
              component="span"
              sx={{
                display: 'block',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#0e7490',
                mb: 0.5,
              }}
            >
              Company &amp; Representatives
            </Typography>
            <h1 className="max-w-m text-4xl font-semibold">About SaaSy</h1>

            <p
              className="max-w-m text-2xl font-condensed-light leading-relaxed"
              style={{ marginBottom: '20px' }}
            >
              At SaaSy Solutions, we help founders, operators, and revenue teams make clear,
              data-driven decisions. Our platform pairs executive financial analytics with external
              market context and optional agency execution—without forcing technical or non-technical
              stakeholders to wrestle with disconnected spreadsheets.
            </p>

            <AboutGrid />

            <Typography variant="h5" component="h2" sx={{ fontWeight: 600, mb: 2 }}>
              How Our Offerings Fit Together
            </Typography>

            <Grid container spacing={{ xs: 2, md: 3 }} sx={{ mb: 4 }}>
              {offerings.map((item) => (
                <Grid key={item.title} size={{ xs: 12, md: 4 }}>
                  <Card variant="outlined" sx={{ height: '100%' }}>
                    <CardContent
                      sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}
                    >
                      <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5, flexGrow: 1 }}>
                        {item.summary}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                        <Button
                          component={Link}
                          href={item.href}
                          size="small"
                          variant="outlined"
                          sx={{ borderColor: '#0e7490', color: '#0e7490' }}
                        >
                          Explore
                        </Button>
                        <Button
                          component={Link}
                          href={item.pricingHref}
                          size="small"
                          endIcon={<ArrowRight size={14} />}
                          sx={{ color: '#0e7490' }}
                        >
                          Pricing
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Paper
              variant="outlined"
              sx={{
                p: 3,
                mb: 4,
                borderColor: '#0e7490',
                backgroundColor: 'rgba(14, 116, 144, 0.04)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, maxWidth: 760 }}>
                <Users size={22} color="#0e7490" style={{ flexShrink: 0, marginTop: 2 }} />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Didn&apos;t get your question answered in chat?
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Browse the team directory below to find a representative for tier scoping,
                    RevOps retainers, or API onboarding, or head straight to{' '}
                    <Link href="/contact">Contact</Link> and <Link href="/pricing">Pricing</Link>.
                  </Typography>
                </Box>
              </Box>
              <Button
                component={Link}
                href="/pricing"
                variant="contained"
                sx={{
                  backgroundColor: '#0e7490',
                  '&:hover': { backgroundColor: '#155e75' },
                }}
              >
                Compare Plans
              </Button>
            </Paper>

            <h2 className="max-w-m text-4xl font-semibold" style={{ marginTop: '20px' }}>
              Meet the Team
            </h2>
            <p
              className="max-w-m text-2xl font-condensed-light leading-relaxed"
              style={{ marginBottom: '12px' }}
            >
              The people behind the magic. Find the representative who matches your product or
              service question.
            </p>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3 }}>
              <Button component={Link} href="/users" variant="outlined" size="small">
                See the Happy Clients
              </Button>
              <Button component={Link} href="/contact" variant="text" size="small" sx={{ color: '#0e7490' }}>
                Contact Us
              </Button>
            </Box>

            <ResponsiveGrid />

            <p style={{ textAlign: 'center', marginTop: 32 }}>
              Portfolio demo content; sample plans and pricing on <Link href="/pricing">Pricing</Link>{' '}
              are not for sale.
            </p>
          </div>
        </div>
      </article>

      <Footer />
    </>
  );
}