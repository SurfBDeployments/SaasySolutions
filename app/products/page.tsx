"use client"

import '../../styles/default.css';
import ResponsiveAppBar from '../components/appbar';
import Footer from '../components/footer';
import MasterDashboard from './masterdashboard';
import { RouteTabs, type NavTabItem } from '../components/route-tabs';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { ArrowRight } from 'lucide-react';

const productTabs: NavTabItem[] = [
  { label: 'SaaS Solutions', href: '/products' },
  { label: 'Contextual Intelligence', href: '/news' },
  { label: 'Weather APIs', href: '/products/weather' },
  { label: 'Agency Services', href: '/products/services' },
];

export default function ProductsPage() {
  return (
    <>
      <ResponsiveAppBar />

      <article>
        <div className="max-w-7xl mx-auto">
          <div className="maincontent">
            <h1
              className="max-w-m text-4xl font-semibold leading-10 tracking-wider text-black dark:text-cyan-800"
              style={{ textAlign: 'left' }}
            >
              Products
            </h1>

            <RouteTabs
              items={productTabs}
              value={0}
              ariaLabel="Products and services sections"
            />

            <Typography
              variant="h6"
              component="p"
              sx={{ color: 'text.secondary', mb: 3, fontWeight: 400 }}
            >
              Best for founders, CFOs, and growing teams who want plug-and-play analytics—showing
              net profit margins, 6-month revenue, EBIT and Debt-to-Equity ratios, MRR/Churn, and
              GraphQL DataGrid access.
            </Typography>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
              <Button
                component={Link}
                href="/pricing?tab=saas&plan=pro"
                variant="contained"
                endIcon={<ArrowRight size={16} />}
                sx={{
                  backgroundColor: '#0e7490',
                  '&:hover': { backgroundColor: '#155e75' },
                }}
              >
                View SaaS Pricing
              </Button>
              <Button
                component={Link}
                href="/pricing?tab=contextual-intelligence&plan=api-pro"
                variant="outlined"
                sx={{ borderColor: '#0e7490', color: '#0e7490' }}
              >
                Compare API Plans
              </Button>
            </Box>

            <MasterDashboard />
          </div>
        </div>
      </article>

      <Footer />
    </>
  );
}