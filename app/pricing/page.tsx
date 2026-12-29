"use client"

import '../../styles/default.css';
import ResponsiveAppBar from '../components/appbar';
import Footer from '../components/footer';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { Check } from 'lucide-react';

import Button from '@mui/material/Button';


const plans = [
  {
    name: 'Starter',
    monthly: '$0',
    yearly: '$0',
    features: ['One API: News or Weather', 'Low usage limit'],
  },
  {
    name: 'Pro',
    monthly: '$19',
    yearly: '$190',
    features: ['News API', 'Weather API', 'Higher usage limits'],
  },
  {
    name: 'Enterprise',
    monthly: '$49',
    yearly: '$490',
    features: ['Everything in Pro', 'Data Visualizations'],
  },
];

export default function Pricing() {
  return (
    <>
      <ResponsiveAppBar />

      <article>
        <div className="max-w-7xl mx-auto">
          <div className="maincontent">
            <h1 className="text-4xl font-semibold leading-10 tracking-wider text-black dark:text-cyan-800" style={{ textAlign: 'left' }}>
              Pricing
            </h1>
            <h2 className="text-2xl leading-relaxed" style={{ marginBottom: '20px' }}>
              Pricing for your business needs.
            </h2>

            <Grid container spacing={{ xs: 2, md: 3 }}>
              {plans.map((plan) => (
                <Grid key={plan.name} size={{ xs: 12, md: 4 }}>
                  <Card variant="outlined" sx={{ height: '100%' }}>
                    <CardContent sx={{ p: 3 }}>
                      <Typography variant="h5" component="h3" gutterBottom>
                        {plan.name}
                      </Typography>
                      <Typography variant="h4" component="p">
                        {plan.monthly}
                        <Typography component="span" sx={{ color: 'text.secondary', transform: 'scale(0.8)' }}> / month</Typography>
                      </Typography>
                      <Typography sx={{ color: 'text.secondary', mb: 3 }}>
                        or {plan.yearly} / year
                      </Typography>
                      <Typography variant="subtitle1" component="h4" sx={{ fontWeight: 600 }}>
                        Key features
                      </Typography>
                      <Button
                        fullWidth
                        variant={plan.name === 'Pro' ? 'contained' : 'outlined'}

                      >
                        {plan.name === 'Starter' ? 'Start for free' : 'Buy this plan'}
                      </Button>
                      <ul style={{ listStyle: 'none', padding: 0, marginTop: 8 }}>
                        {plan.features.map((feature) => (
                          <li key={feature} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                            <Check size={18} aria-hidden="true" style={{ flexShrink: 0, color: '#0e7490' }} />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <p style={{ textAlign: 'center', marginTop: 24 }}>Demo pricing, nothing is for sale.</p>
          </div>
        </div>
      </article>

      <Footer />
    </>
  );
}