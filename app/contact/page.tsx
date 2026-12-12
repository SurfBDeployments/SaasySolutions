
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
import ContactForm from './contactform';



export function MediaCard() {
  return (
    <Card sx={{ maxWidth: 500, height: 425 }}>
      <CardMedia
        sx={{ height: 250 }}
        image="/techphoto3.png"
        title="John - Sales Rep"
      />
      <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontSize: '1.125rem' }}>
          John - Business Development
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Contact John for your Sales and Business needs at SaaSy.
        </Typography>
        <CardActions>
          <Button size="small" variant="outlined">Let&apos;s Get Started</Button>

        </CardActions>

      </CardContent>

    </Card>
  );
}
export function MediaCard2() {
  return (
    <Card sx={{ maxWidth: 500, height: 425 }}>
      <CardMedia
        sx={{ height: 250 }}
        image="/techphoto2.png"
        title=" Robin - Account Support"
      />
      <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontSize: '1.125rem' }}>
          Robin - Account Support
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Contact Robin for your Accounts and Pricing needs at SaaSy.
        </Typography>
        <CardActions>
          <Button size="small" variant="outlined">Find Answers</Button>

        </CardActions>
      </CardContent>

    </Card>
  );
}
export function MediaCard3() {
  return (
    <Card sx={{ maxWidth: 500, height: 425 }}>
      <CardMedia
        sx={{ height: 250 }}
        image="/techphoto1.png"
        title="Bob - Customer Service"
      />
      <CardContent>
        <Typography gutterBottom variant="h6" component="div" sx={{ fontSize: '1.125rem' }}>
          Bob - Tech Support
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Contact Bob for any Technical Issues you may have at SaaSy.
        </Typography>
        <CardActions>
          <Button size="small" variant="outlined">Open a Support Ticket</Button>

        </CardActions>

      </CardContent>
    </Card>
  );
}

export function ResponsiveGrid() {
  return (
    <Box sx={{ flexGrow: 1, alignContent: 'center', alignItems: 'center' }}>
      <Grid container spacing={{ xs: 2, md: 3 }}>
        {[MediaCard, MediaCard2, MediaCard3].map((Component, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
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
          <div className='maincontent'>
            <h1 className="max-w-m text-4xl font-semibold">Contact Us</h1>
            <h3 className="max-w-m text-2xl font-condensed-light leading-relaxed" style={{ marginBottom: '20px' }}>The people behind the magic.
              Get in touch with our team of experts to learn more about how we can help you achieve your goals.
              Tell us more about yourself and what you&apos;d like to chat about. Someone from SaaSy will be in touch shortly.</h3>

            <ResponsiveGrid />
            <ContactForm />
          </div>



        </div>
      </article>
      <Footer />
    </>

  );
}