import { useMemo, useState } from 'react';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Divider,
  FormControlLabel,
  IconButton,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
  Grid2,
  Pagination,
  Rating,
  Slider,
  Switch,
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import TuneIcon from '@mui/icons-material/Tune';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import { Collapsible, EmptyState, Highlight, HoverCard, Section, StatusPill } from '../../components/ui';
import { shopCategories } from '../../data/ecommerce';
import { useStore } from '../../store';
import { useToast } from '../../hooks';

export function ShopPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { products, addToCart } = useStore();
  const toast = useToast();
  const [params] = useSearchParams();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(params.get('category') || 'All');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  const [page, setPage] = useState(1);
  const [loadingId, setLoadingId] = useState('');

  const filtered = useMemo(
    () =>
      products.filter((item) => {
        if (category !== 'All' && item.category !== category) return false;
        if (item.price < priceRange[0] || item.price > priceRange[1]) return false;
        if (item.rating < minRating) return false;
        if (inStockOnly && item.stockCount <= 0) return false;

        const q = query.toLowerCase();
        if (!q) return true;
        return [item.name, item.brand, item.category].some((v) => v.toLowerCase().includes(q));
      }),
    [products, category, priceRange, minRating, inStockOnly, query]
  );

  const sorted = useMemo(() => {
    const list = [...filtered];
    switch (sortBy) {
      case 'price-low':
        return list.sort((a, b) => a.price - b.price);
      case 'price-high':
        return list.sort((a, b) => b.price - a.price);
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating);
      case 'new':
        return list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
      default:
        return list.sort((a, b) => Number(b.onSale) - Number(a.onSale));
    }
  }, [filtered, sortBy]);

  const pageSize = isMobile ? 8 : 12;
  const paged = sorted.slice((page - 1) * pageSize, page * pageSize);

  const handleAdd = async (product) => {
    setLoadingId(product.id);
    await addToCart(product, 1);
    setLoadingId('');
    toast({ title: `${product.name} added to cart`, status: 'success' });
  };

  return (
    <Stack spacing={2}>
      <Section
        title="Shop"
        subtitle="Discover curated picks with filters, ratings, and quick actions."
        rightAction={
          <Stack direction="row" spacing={1} alignItems="center">
            <TextField
              size="small"
              placeholder="Search products"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              sx={{ minWidth: { xs: 170, sm: 240 } }}
            />
          </Stack>
        }
      />

      <Grid2 container spacing={{ xs: 1.5, md: 2.5 }} alignItems="flex-start">
        <Grid2 size={{ xs: 12, md: 3 }}>
          <Section
            title="Filters"
            subtitle="Refine by price, category and rating"
            card
            sx={{ position: { md: 'sticky' }, top: { md: 88 } }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <TuneIcon fontSize="small" />
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                Filter Products
              </Typography>
            </Stack>
            <Divider />
          <Collapsible title="Price range" defaultOpen>
            <Slider value={priceRange} min={0} max={500} onChange={(_, v) => setPriceRange(v)} valueLabelDisplay="auto" size="small" />
            <Typography variant="caption" color="text.secondary">
              ${priceRange[0]} - ${priceRange[1]}
            </Typography>
          </Collapsible>
          <Collapsible title="Categories" defaultOpen>
            <Stack spacing={0.75}>
              <Button size="small" variant={category === 'All' ? 'contained' : 'text'} onClick={() => { setCategory('All'); setPage(1); }}>All</Button>
              {shopCategories.map((item) => (
                <Button key={item} size="small" variant={category === item ? 'contained' : 'text'} onClick={() => { setCategory(item); setPage(1); }}>
                  {item}
                </Button>
              ))}
            </Stack>
          </Collapsible>
          <Collapsible title="Minimum rating" defaultOpen>
            <Rating value={minRating} onChange={(_, v) => setMinRating(v || 0)} precision={0.5} />
          </Collapsible>
          <FormControlLabel control={<Switch checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} />} label="In stock only" />
          <Divider />
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Chip size="small" label={`${sorted.length} items`} />
            {category !== 'All' ? <Chip size="small" label={category} color="primary" /> : null}
            {inStockOnly ? <Chip size="small" label="In Stock" color="success" /> : null}
          </Stack>
          </Section>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 9 }}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={1}
                sx={{ mb: 1.75 }}
              >
                <Typography variant="body2" color="text.secondary">
                  <Typography component="span" variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {sorted.length} items
                  </Typography>{' '}
                  based on your filters
                </Typography>
                <Select
                  size="small"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  sx={{ minWidth: 190 }}
                >
                  <MenuItem value="recommended">Recommended</MenuItem>
                  <MenuItem value="new">What's New</MenuItem>
                  <MenuItem value="rating">Customer Rating</MenuItem>
                  <MenuItem value="price-low">Price: Low to High</MenuItem>
                  <MenuItem value="price-high">Price: High to Low</MenuItem>
                </Select>
              </Stack>

          {paged.length === 0 ? (
            <EmptyState title="No products found" description="Try changing filters or search terms." compact />
          ) : (
            <Grid2 container spacing={{ xs: 1.25, sm: 1.5, md: 2 }}>
              {paged.map((item) => (
                <Grid2 key={item.id} size={{ xs: 6, sm: 4, xl: 3 }}>
                  <Card
                    sx={{
                      height: '100%',
                      borderRadius: 2.5,
                      boxShadow: 'none',
                      border: '1px solid',
                      borderColor: 'divider',
                      '&:hover': { borderColor: 'primary.light', transform: 'translateY(-2px)' },
                      transition: 'all 160ms ease',
                    }}
                  >
                    <CardActionArea component={RouterLink} to={`/product/${item.id}`} sx={{ alignItems: 'stretch', height: '100%' }}>
                      <Box sx={{ position: 'relative' }}>
                        <CardMedia component="img" image={item.images[0]} alt={item.name} sx={{ aspectRatio: '3/4', objectFit: 'cover' }} />
                        <IconButton
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            bgcolor: 'rgba(255,255,255,0.88)',
                            '&:hover': { bgcolor: 'rgba(255,255,255,1)' },
                          }}
                        >
                          <FavoriteBorderIcon sx={{ fontSize: 17 }} />
                        </IconButton>
                        <Stack direction="row" spacing={0.5} sx={{ position: 'absolute', left: 8, top: 8 }}>
                          {item.onSale ? <Chip label="SALE" size="small" color="warning" /> : null}
                          {item.isNew ? <Chip label="NEW" size="small" color="info" /> : null}
                        </Stack>
                      </Box>
                      <CardContent sx={{ p: 1.25 }}>
                        <Stack spacing={0.55}>
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: '0.02em' }}>
                            <Highlight text={item.brand.toUpperCase()} query={query} />
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
                            <Highlight text={item.name} query={query} />
                          </Typography>
                          <Stack direction="row" spacing={0.75} alignItems="center" flexWrap="wrap" useFlexGap>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>${item.price}</Typography>
                            {item.oldPrice ? (
                              <>
                                <Typography variant="caption" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                                  ${item.oldPrice}
                                </Typography>
                                <Typography variant="caption" color="success.main" sx={{ fontWeight: 700 }}>
                                  {Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)}% OFF
                                </Typography>
                              </>
                            ) : null}
                          </Stack>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <Rating value={item.rating} precision={0.1} readOnly size="small" />
                            <Typography variant="caption" color="text.secondary">({item.reviewCount})</Typography>
                          </Stack>
                          <StatusPill
                            status={item.stockCount > 10 ? 'success' : item.stockCount > 0 ? 'warning' : 'error'}
                            label={item.stockCount > 10 ? 'In Stock' : item.stockCount > 0 ? 'Low Stock' : 'Out of Stock'}
                            size="small"
                            dot
                          />
                        </Stack>
                      </CardContent>
                    </CardActionArea>
                    <CardContent sx={{ px: 1.25, pt: 0, pb: '10px !important' }}>
                      <Stack spacing={0.85}>
                        <HoverCard
                          trigger={(
                            <Stack direction="row" spacing={0.8} alignItems="center" sx={{ width: 'fit-content', cursor: 'pointer' }}>
                              <Avatar sx={{ width: 24, height: 24 }}>{item.seller[0]}</Avatar>
                              <Typography variant="caption">{item.seller}</Typography>
                            </Stack>
                          )}
                          title={item.seller}
                          description="Verified seller with quick dispatch and reliable support."
                          actionLabel="View store"
                        />
                        <Button size="small" onClick={() => handleAdd(item)} disabled={item.stockCount <= 0 || loadingId === item.id} fullWidth>
                          {loadingId === item.id ? <CircularProgress size={14} color="inherit" /> : 'Add to Bag'}
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid2>
              ))}
            </Grid2>
          )}

              <Stack direction="row" justifyContent="center" sx={{ pt: 2 }}>
            <Pagination page={page} count={Math.max(1, Math.ceil(sorted.length / pageSize))} onChange={(_, p) => setPage(p)} />
          </Stack>
            </CardContent>
          </Card>
        </Grid2>
      </Grid2>
    </Stack>
  );
}
