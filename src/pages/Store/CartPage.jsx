import { useState } from 'react';
import {
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  Grid2,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { EmptyState, InfoList, Section, useConfirmDialog } from '../../components/ui';
import { useStore } from '../../store';

export function CartPage() {
  const navigate = useNavigate();
  const { cart, subtotal, updateQty, removeFromCart } = useStore();
  const { confirm } = useConfirmDialog();
  const [busyId, setBusyId] = useState('');

  const handleRemove = async (item) => {
    const ok = await confirm({ title: 'Remove item', description: `Remove ${item.name} from cart?` });
    if (!ok) return;
    setBusyId(item.id);
    await removeFromCart(item.id);
    setBusyId('');
  };

  if (!cart.length) {
    return <EmptyState title="Your cart is empty" description="Looks like you have not added products yet." primaryAction={{ label: 'Go to Shop', onClick: () => navigate('/shop') }} />;
  }

  return (
    <Grid2 container spacing={2}>
      <Grid2 size={{ xs: 12, md: 8 }}>
        <Section title="Cart" subtitle="Review your selected items" card>
          <InfoList
            items={cart.map((item) => ({
              id: item.id,
              primary: item.name,
              secondary: `$${item.price} • ${item.status}`,
              avatar: item.image,
            }))}
            dividers
            rightAction={(item) => {
              const source = cart.find((x) => x.id === item.id);
              return (
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <IconButton size="small" onClick={async () => { setBusyId(item.id); await updateQty(item.id, source.qty - 1); setBusyId(''); }}><RemoveIcon fontSize="small" /></IconButton>
                  <Typography variant="body2" sx={{ minWidth: 16, textAlign: 'center' }}>{source.qty}</Typography>
                  <IconButton size="small" onClick={async () => { setBusyId(item.id); await updateQty(item.id, source.qty + 1); setBusyId(''); }}><AddIcon fontSize="small" /></IconButton>
                  <IconButton size="small" color="error" onClick={() => handleRemove(source)}><DeleteOutlineIcon fontSize="small" /></IconButton>
                  {busyId === item.id ? <CircularProgress size={14} /> : null}
                </Stack>
              );
            }}
          />
        </Section>
      </Grid2>

      <Grid2 size={{ xs: 12, md: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h6">Summary</Typography>
            <Divider sx={{ my: 1.25 }} />
            <Stack spacing={0.75}>
              <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
              <Row label="Shipping" value="$9.00" />
              <Row label="Tax" value={`$${(subtotal * 0.08).toFixed(2)}`} />
              <Divider sx={{ my: 0.5 }} />
              <Row label="Total" value={`$${(subtotal + 9 + subtotal * 0.08).toFixed(2)}`} bold />
            </Stack>
            <Button fullWidth sx={{ mt: 2 }} component={RouterLink} to="/checkout">Proceed to Checkout</Button>
          </CardContent>
        </Card>
      </Grid2>
    </Grid2>
  );
}

function Row({ label, value, bold = false }) {
  return (
    <Stack direction="row" justifyContent="space-between">
      <Typography color="text.secondary">{label}</Typography>
      <Typography sx={{ fontWeight: bold ? 700 : 500 }}>{value}</Typography>
    </Stack>
  );
}
