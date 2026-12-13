"use client"
import '../../styles/default.css';
import ResponsiveAppBar from '../components/appbar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Footer from '../components/footer';

const valueCardBaseSx = {
  width: '100%',
  height: '100%',
  color: '#fff',
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.2)',
};

export function Customer() {
  return (
    <Card sx={{ ...valueCardBaseSx, backgroundColor: '#1976d2' }}>
      <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: '600' }}>
          Customer Focused
        </Typography>
        <Typography variant="body2" sx={{ color: '#fff', fontSize: '1rem' }}>
          Customers and Relationships matter. We care deeply about the well-being and success of our employees, customers, and partners. We are a diverse, open-minded, international team pushing big ideas to help your organization make better, data-driven decisions.
        </Typography>
      </CardContent>
    </Card>
  );
}

export function Results() {
  return (
    <Card sx={{ ...valueCardBaseSx, backgroundColor: '#414756' }}>
      <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: '600' }}>
          Results-Driven
        </Typography>
        <Typography variant="body2" sx={{ color: '#fff', fontSize: '1rem' }}>
          Your goals go beyond acquisition. We are relentlessly focused on delivering measurable value, separating meaningful progress from empty noise to ensure every effort drives your business forward. We are driven to get you results that make a difference!
        </Typography>
      </CardContent>
    </Card>
  );
}

export function Ownership() {
  return (
    <Card sx={{ ...valueCardBaseSx, backgroundColor: '#046531' }}>
      <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: '600' }}>
          Ownership
        </Typography>
        <Typography variant="body2" sx={{ color: '#fff', fontSize: '1rem' }}>
          We take ownership over everything we do. We do not just build solutions; we own them. On this team, ownership means skipping the red tape, eliminating excuses, and treating your business goals as our very own. We do not wait for permission to innovate, we just do it.
        </Typography>
      </CardContent>
    </Card>
  );
}

export function Revenue() {
  return (
    <Card sx={{ ...valueCardBaseSx, backgroundColor: '#c94669' }}>
      <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: '600' }}>
          Growth and Revenue Focused
        </Typography>
        <Typography variant="body2" sx={{ color: '#fff', fontSize: '1rem' }}>
          Grow revenue faster with smart sales software that analyzes customer behavior and prioritizes high-potential leads. Integrated with Commerce Hub for AI-powered quote creation, this powerful combination enables our reps to close deals even faster.
        </Typography>
      </CardContent>
    </Card>
  );
}

interface TeamCardProps {
  image: string;
  title: string;
  name: string;
  description: string;
}

function TeamCard({ image, title, name, description }: TeamCardProps) {
  return (
    <Card sx={{ maxWidth: { xs: '100%', sm: 250 }, width: '100%', height: '100%' }}>
      <CardMedia
        sx={{
          height: { xs: 300, sm: 400, md: 500 },
          backgroundSize: 'cover',
          backgroundPosition: 'inherit'

        }}
        image={image}
        title={title}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: '600' }}>
          {name}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '1rem' }}>
          {description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  );
}

export function MediaCard() {
  return (
    <TeamCard
      image="/model-1.png"
      title="Erica - Sales Rep"
      name="Erica"
      description="Meet Erica an Sales Representative for SaaSy"
    />
  );
}

export function MediaCard2() {
  return (
    <TeamCard
      image="/guymodel-1.png"
      title="Matt - Social Media Manager"
      name="Matt"
      description="Meet Matt your Social Media Manager at SaaSy."
    />
  );
}

export function MediaCard3() {
  return (
    <TeamCard
      image="/guymodel-2.png"
      title="Rick - Account Manager "
      name="Rick"
      description="Meet Rick your Account Manager at SaaSy."
    />
  );
}

export function MediaCard4() {
  return (
    <TeamCard
      image="/model-2.png"
      title="Josie- Clients Manager "
      name="Josie"
      description="Meet Josie your Client Manager at SaaSy."
    />
  );
}

export function MediaCard5() {
  return (
    <TeamCard
      image="/model-3.png"
      title="Zara - Sales Rep"
      name="Zara"
      description="Meet Zara an Sales Representative for SaaSy"
    />
  );
}

export function MediaCard6() {
  return (
    <TeamCard
      image="/guymodel-3.png"
      title="Rajesh- Tech Manager "
      name="Rajesh"
      description="Meet Rajesh your Tech Manager at SaaSy."
    />
  );
}

export function ResponsiveGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {[MediaCard, MediaCard2, MediaCard3, MediaCard4, MediaCard5, MediaCard6].map((Component, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <Component />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export function AboutGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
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
            <h1 className="max-w-m text-4xl font-semibold">About SaaSy</h1>
            <p className="max-w-m text-2xl font-condensed-light leading-relaxed" style={{ marginBottom: '20px' }}>
              At SaaSy Solutions, we believe everyone can make successful data-driven decisions. SaaSy is a premier sales and marketing partner dedicated to scaling B2B software organizations. They just need the right tools and the right people. Our mission is to break down the barriers in data analytics and make it accessible to all, regardless of technical background or role. We help businesses connect to their users with their data.
            </p>

            <AboutGrid />
            <h2 className="max-w-m text-4xl font-semibold" style={{ marginTop: '20px' }}>Meet the Team</h2>
            <p className="max-w-m text-2xl font-condensed-light leading-relaxed" style={{ marginBottom: '20px' }}>
              The people behind the magic. Our team is our greatest asset. From collaborative projects to fun office moments, see the talented individuals who bring our agency to life and drive our success.
            </p>
            <h3><a href="/users">See the Happy Clients</a></h3>
            <ResponsiveGrid />
          </div>
        </div>
      </article>

      <Footer />
    </>
  );
}