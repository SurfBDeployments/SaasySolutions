"use client";

import "../../styles/default.css";
import Link from "next/link";
import ResponsiveAppBar from "../components/appbar";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Footer from "../components/footer";
import ContactForm from "./contactform";
import { ArrowRight, Users } from "lucide-react";

type ContactCardItem = {
  image: string;
  title: string;
  reps: string;
  badge: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

const contactCards: ContactCardItem[] = [
  {
    image: "/techphoto3.png",
    title: "Sales & Tier Scoping",
    reps: "Erica & Zara — Sales Representatives",
    badge: "SaaS & API Plans",
    description:
      "Compare Starter, Pro, Enterprise, or Contextual Intelligence API tiers and scope custom team seats.",
    primaryLabel: "Compare Plans",
    primaryHref: "/pricing?tab=saas&plan=pro",
    secondaryLabel: "SaaS Solutions",
    secondaryHref: "/products",
  },
  {
    image: "/techphoto2.png",
    title: "RevOps & Client Audits",
    reps: "Rick & Josie — Account & Client Managers",
    badge: "Agency Services",
    description:
      "Coordinate Setup Sprints, RevOps Retainers, renewals, and monthly MRR, Churn, or EBIT reviews.",
    primaryLabel: "View Retainers",
    primaryHref: "/pricing?tab=agency-services&plan=revops-retainer",
    secondaryLabel: "Agency Services",
    secondaryHref: "/products/services",
  },

  {
    image: "/techphoto1.png",
    title: "API, DataGrid & Growth",
    reps: "Rajesh (Tech) & Matt (Social Media)",
    badge: "Contextual Intelligence",
    description:
      "Get support for GraphQL DataGrid queries, News and Weather API keys, onboarding, or Growth Partner campaigns.",
    primaryLabel: "View API Plans",
    primaryHref: "/pricing?tab=contextual-intelligence&plan=api-pro",
    secondaryLabel: "Explore APIs",
    secondaryHref: "/news",
  },
];

function ContactCard({ item }: { item: ContactCardItem }) {
  return (
    <Card
      variant="outlined"
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <CardMedia
        sx={{ height: 220, backgroundSize: "cover", backgroundPosition: "center top" }}
        image={item.image}
        title={item.title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Chip
          label={item.badge}
          size="small"
          sx={{
            mb: 1.5,
            backgroundColor: "rgba(14, 116, 144, 0.1)",
            color: "#046531",
            fontWeight: 600,
          }}
        />
        <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 600 }}>
          {item.title}
        </Typography>
        <Typography variant="subtitle2" sx={{ color: "text.secondary", mb: 1 }}>
          {item.reps}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {item.description}
        </Typography>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2, justifyContent: "space-between" }}>
        <Button
          component={Link}
          href={item.primaryHref}
          size="small"
          endIcon={<ArrowRight size={14} />}
          sx={{ color: "#046531" }}
        >
          {item.primaryLabel}
        </Button>
        <Button component={Link} href={item.secondaryHref} size="small" sx={{ color: "#046531" }}>
          {item.secondaryLabel}
        </Button>
      </CardActions>
    </Card>
  );
}

export function ResponsiveGrid() {
  return (
    <Box sx={{ flexGrow: 1, mb: 4 }}>
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {contactCards.map((item) => (
          <Grid key={item.title} size={{ xs: 12, sm: 6, md: 4 }}>
            <ContactCard item={item} />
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
                display: "block",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#046531",
                mb: 0.5,
              }}
            >
              Company &amp; Support
            </Typography>
            <h1 className="max-w-m text-4xl font-semibold">Contact Us</h1>
            <Typography
              variant="h6"
              component="p"
              sx={{ color: 'text.secondary', mt: 2, mb: 3, fontWeight: 400 }}
            >
              Did not get your question answered in chat? Connect with the SaaSy representatives
              aligned to our offerings, or send a note below and someone will follow up shortly.
            </Typography>


            <Paper
              variant="outlined"
              sx={{
                p: 2.5,
                mb: 3,
                borderColor: "#046531",
                backgroundColor: "rgba(14, 116, 144, 0.04)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Users size={20} color="#046531" />
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Want individual bios first? View the full roster on{" "}
                  <Link href="/about">About SaaSy</Link> or check sample tiers on{" "}
                  <Link href="/pricing">Pricing</Link>.
                </Typography>
              </Box>
              <Button
                component={Link}
                href="/about"
                size="small"
                variant="outlined"
                sx={{ borderColor: "#046531", color: "#046531" }}
              >
                Meet the Team
              </Button>
            </Paper>

            <ResponsiveGrid />
            <ContactForm />
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}