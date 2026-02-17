import { Button, Card, CardContent, Chip, Grid2, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { Carousel, Marquee, Section, StatusPill } from '../../components/ui';
import { shopCategories, trustedLogos } from '../../data/ecommerce';
import { useStore } from '../../store';

export function HomePage() {
  const { products } = useStore();
  const featured = products.slice(0, 8);

  return (
    <Stack spacing={2.5}>
      <Card sx={{ overflow: 'hidden' }}>
        <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
          <Stack spacing={2} alignItems="flex-start">
            <Typography variant="overline" color="primary.main">Modern Storefront</Typography>
            <Typography variant="h3" sx={{ maxWidth: 760 }}>
              Discover curated products built with your reusable UI Toolkit.
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 700 }}>
              A simple ecommerce demo showcasing realistic screens, polished interactions, and reusable components.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
              <Button variant="contained" component={RouterLink} to="/shop">Start Shopping</Button>
              <Button variant="outlined" component={RouterLink} to="/">Toolkit Overview</Button>
              <Button variant="outlined" component={RouterLink} to="/admin/products">Open Admin</Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <Section title="Featured Products" subtitle="Scroll-snap carousel with polished cards" card>
        <Carousel
          items={featured}
          slidesPerView={{ xs: 1, sm: 2, lg: 3 }}
          autoplay
          renderItem={(item) => (
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{item.name}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ my: 0.5 }}>{item.brand} • {item.category}</Typography>
                <Typography variant="h6">${item.price}</Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  {item.isNew ? <StatusPill label="New" status="info" dot /> : null}
                  {item.onSale ? <StatusPill label="Sale" status="warning" dot /> : null}
                </Stack>
              </CardContent>
            </Card>
          )}
        />
      </Section>

      <Section title="Trusted by" subtitle="Marquee strip with reduced-motion support" card>
        <Marquee items={trustedLogos} speed={18} renderItem={(item) => <Typography sx={{ fontWeight: 700 }}>{item}</Typography>} />
      </Section>

      <Section title="Browse Categories" subtitle="Quick entry points" card>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {shopCategories.map((category) => (
            <Chip key={category} label={category} component={RouterLink} to={`/shop?category=${encodeURIComponent(category)}`} clickable />
          ))}
        </Stack>
      </Section>

      <Grid2 container spacing={2}>
        {[{ title: 'Free Shipping', status: 'success' }, { title: 'Limited Drops', status: 'warning' }, { title: 'New Arrivals', status: 'info' }].map((item) => (
          <Grid2 key={item.title} size={{ xs: 12, md: 4 }}>
            <Card>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{item.title}</Typography>
                  <StatusPill status={item.status} variant="soft" dot />
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                  Clean promo card pattern for marketing highlights and storefront updates.
                </Typography>
              </CardContent>
            </Card>
          </Grid2>
        ))}
      </Grid2>
    </Stack>
  );
}
