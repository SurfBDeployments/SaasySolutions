"use client"

import Link from 'next/link';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

export type NavTabItem = {
  label: string;
  href: string;
};

type RouteTabsProps = {
  items: NavTabItem[];
  value: number;
  ariaLabel: string;
  onChange?: (nextIndex: number) => void;
};

export function RouteTabs({ items, value, ariaLabel, onChange }: RouteTabsProps) {
  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', mt: 2, mb: 3 }}>
      <Tabs
        value={value}
        onChange={(_, nextValue) => onChange?.(nextValue)}
        aria-label={ariaLabel}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          '& .MuiTabs-indicator': { backgroundColor: '#0e7490', height: 2.5 },
          '& .MuiTab-root.Mui-selected': { color: '#0e7490', fontWeight: 600 },
        }}
      >
        {items.map((item) => (
          <Tab key={item.href} label={item.label} component={Link} href={item.href} />
        ))}
      </Tabs>
    </Box>
  );
}