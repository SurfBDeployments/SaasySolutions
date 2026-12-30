'use client';

import ResponsiveAppBar from '../components/appbar';
import Footer from '../components/footer';
import '../../styles/default.css';
import { RouteTabs, type NavTabItem } from '../components/route-tabs';
import NavBar from '../components/newsnav';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';


const cardStyles = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
  gap: '20px',
  padding: '16px',
};

const imageStyles = {
  width: '100%',
  height: '220px',
  objectFit: 'cover' as const,
};

const contentStyles = {
  minHeight: '220px',
};



type NewsItem = {
  id?: string | number | null;
  title?: string;
  name?: string;
  source?: {
    id?: string | null;
    name?: string;
  };
  author?: string | null;
  description?: string | null;
  url?: string;
  urlToImage?: string;
  publishedAt?: string | null;
  content?: string | null;
};

interface NewsClientProps {
  data: NewsItem[];
}

export default function NewsOldClient({ data }: NewsClientProps) {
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
              Contextual Intelligence
            </h1>


            <Typography
              variant="h6"
              component="p"
              sx={{ color: 'text.secondary', mb: 2, fontWeight: 400 }}
            >
              Best for developers, analysts, and businesses layering external market signals onto
              internal metrics—powered by our REST News API alongside{' '}
              <Link href="/products/weather">Weather APIs</Link> for demand context.
            </Typography>

            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 2,
                mb: 3,
              }}
            >
              <Button
                component={Link}
                href="/pricing?tab=contextual-intelligence&plan=api-pro"
                variant="contained"
                endIcon={<ArrowRight size={16} />}
                sx={{
                  backgroundColor: '#0e7490',
                  '&:hover': { backgroundColor: '#155e75' },
                }}
              >
                View API Pricing
              </Button>
              <Button
                component={Link}
                href="/products/weather"
                variant="outlined"
                sx={{ borderColor: '#0e7490', color: '#0e7490' }}
              >
                Open Weather APIs
              </Button>
              <Chip
                label="REST API • API-Key Auth"
                size="small"
                variant="outlined"
                sx={{ borderColor: '#0e7490', color: '#0e7490' }}
              />
            </Box>

            <Box sx={{ mb: 2 }}>
              <NavBar />
            </Box>

            <Paper sx={{ width: '100%', padding: 2, backgroundColor: '#fafafa' }}>
              <div style={cardStyles}>
                {data.length === 0 ? (
                  <Typography>No market signal items available.</Typography>
                ) : (
                  data.map((newsItem, index) => (
                    <Card
                      key={newsItem.url || newsItem.id || index}
                      sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                    >
                      {newsItem.urlToImage ? (
                        <CardMedia
                          component="img"
                          image={newsItem.urlToImage}
                          alt={newsItem.title || newsItem.name || 'News image'}
                          sx={imageStyles}
                        />
                      ) : null}

                      <CardContent sx={{ ...contentStyles, flexGrow: 1 }}>
                        <Typography variant="h6" component="h2" gutterBottom>
                          {newsItem.title || newsItem.name || 'Untitled story'}
                        </Typography>
                        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                          {newsItem.author
                            ? `By ${newsItem.author}`
                            : newsItem.source?.name
                              ? `Source: ${newsItem.source.name}`
                              : 'Author unknown'}
                        </Typography>
                        <Typography
                          variant="caption"
                          component="div"
                          color="text.secondary"
                          sx={{ display: 'block' }}
                          gutterBottom
                        >
                          {newsItem.publishedAt
                            ? new Date(newsItem.publishedAt).toLocaleString()
                            : 'Publish date unavailable'}
                        </Typography>
                        <Typography variant="body2" component="p">
                          {newsItem.content || newsItem.description || 'No content provided.'}
                        </Typography>
                      </CardContent>

                      <CardActions sx={{ px: 2, pb: 2 }}>
                        {newsItem.url ? (
                          <Button
                            size="small"
                            href={newsItem.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            endIcon={<ExternalLink size={14} />}
                            sx={{ color: '#0e7490' }}
                          >
                            Read More
                          </Button>
                        ) : (
                          <Button size="small" disabled>
                            Read More
                          </Button>
                        )}
                      </CardActions>
                    </Card>
                  ))
                )}
              </div>
            </Paper>

            <p style={{ textAlign: 'center', marginTop: 24 }}>
              Sample external signal feed for demo purposes.
            </p>
          </div>
        </div>
      </article>

      <Footer />
    </>
  );
}