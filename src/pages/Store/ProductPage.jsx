import { useMemo, useState } from 'react';
import {
  Alert,
  Button,
  Card,
  CardContent,
  Divider,
  Grid2,
  Rating,
  Stack,
  Tab,
  Tabs,
  Tooltip,
  Typography,
  CircularProgress,
} from '@mui/material';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import { useNavigate, useParams } from 'react-router-dom';
import { Carousel, Collapsible, EmptyState, QRCode, Section, StatusPill } from '../../components/ui';
import { faqItems, reviewItems } from '../../data/ecommerce';
import { useStore } from '../../store';
import { useToast } from '../../hooks';

export function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { products, addToCart } = useStore();

  const product = useMemo(() => products.find((item) => item.id === id), [products, id]);
  const [tab, setTab] = useState(0);
  const [adding, setAdding] = useState(false);

  if (!product) {
    return <EmptyState title="Product not found" description="The selected product is unavailable." primaryAction={{ label: 'Back to Shop', onClick: () => navigate('/shop') }} />;
  }

  const stockLabel = product.stockCount > 10 ? 'In Stock' : product.stockCount > 0 ? 'Low Stock' : 'Out of Stock';
  const stockStatus = product.stockCount > 10 ? 'success' : product.stockCount > 0 ? 'warning' : 'error';

  const handleAdd = async () => {
    setAdding(true);
    await addToCart(product, 1);
    setAdding(false);
    toast({ title: `${product.name} added to cart`, status: 'success' });
  };

  return (
    <Stack spacing={2.5}>
      <Alert severity="info" variant="outlined">Limited-time promo: free shipping on this item.</Alert>

      <Grid2 container spacing={2}>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Carousel
            items={product.images}
            slidesPerView={1}
            renderItem={(url) => (
              <Card>
                <CardContent sx={{ p: 0 }}>
                  <Stack sx={{ aspectRatio: '4 / 3', overflow: 'hidden' }}>
                    <img src={url} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </Stack>
                </CardContent>
              </Card>
            )}
          />
        </Grid2>

        <Grid2 size={{ xs: 12, md: 6 }}>
          <Section title={product.name} subtitle={`${product.brand} • ${product.category}`}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Rating value={product.rating} precision={0.1} readOnly />
              <Typography color="text.secondary">({product.reviewCount} reviews)</Typography>
            </Stack>
            <StatusPill status={stockStatus} label={stockLabel} dot />
            <Typography variant="h4">${product.price}</Typography>

            <Stack direction="row" spacing={1} alignItems="center">
              <Button onClick={handleAdd} disabled={product.stockCount <= 0 || adding}>
                {adding ? <CircularProgress size={14} color="inherit" /> : 'Add to cart'}
              </Button>
              <Button variant="outlined" onClick={() => navigate('/cart')}>Go to cart</Button>
            </Stack>

            <Tooltip title="Delivery in 2-4 business days">
              <Stack direction="row" spacing={0.75} alignItems="center" sx={{ width: 'fit-content', cursor: 'help' }}>
                <LocalShippingOutlinedIcon fontSize="small" />
                <Typography variant="body2" color="text.secondary">Shipping details</Typography>
              </Stack>
            </Tooltip>
          </Section>
        </Grid2>
      </Grid2>

      <Card>
        <CardContent>
          <Tabs value={tab} onChange={(_, value) => setTab(value)} variant="scrollable" scrollButtons="auto">
            {['Description', 'Specs', 'Reviews', 'Shipping'].map((label) => <Tab key={label} label={label} />)}
          </Tabs>
          <Divider sx={{ my: 1.5 }} />

          {tab === 0 ? <Typography color="text.secondary">{product.description}</Typography> : null}
          {tab === 1 ? (
            <Stack spacing={0.75}>
              {Object.entries(product.specs).map(([key, value]) => (
                <Typography key={key} color="text.secondary"><strong>{key}:</strong> {value}</Typography>
              ))}
            </Stack>
          ) : null}
          {tab === 2 ? (
            <Stack spacing={1}>
              {reviewItems.map((review) => (
                <Card key={review.id} variant="outlined"><CardContent><Typography sx={{ fontWeight: 700 }}>{review.author}</Typography><Rating value={review.rating} readOnly size="small" /><Typography color="text.secondary">{review.text}</Typography></CardContent></Card>
              ))}
            </Stack>
          ) : null}
          {tab === 3 ? <Typography color="text.secondary">Express options available in selected regions.</Typography> : null}
        </CardContent>
      </Card>

      <Section title="FAQ" subtitle="Common questions" card>
        {faqItems.map((item) => (
          <Collapsible key={item.title} title={item.title}>
            <Typography color="text.secondary">{item.content}</Typography>
          </Collapsible>
        ))}
      </Section>

      <Section title="Scan on mobile" subtitle="QR for quick product access" card>
        <QRCode value={`https://example.com/product/${product.id}`} />
      </Section>
    </Stack>
  );
}
