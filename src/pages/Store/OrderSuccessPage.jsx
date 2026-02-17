import { Button, Card, CardContent, Stack, Typography } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { QRCode, Section, Timeline } from '../../components/ui';
import { defaultOrderTimeline } from '../../data/ecommerce';

export function OrderSuccessPage() {
  const location = useLocation();
  const orderId = location.state?.orderId || 'ORD-000000';

  return (
    <Stack spacing={2.5}>
      <Section
        title="Order Successful"
        subtitle={`Thanks for your purchase. Your order id is ${orderId}.`}
        rightAction={<Button component={RouterLink} to="/shop">Back to Shop</Button>}
      />

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 1 }}>Order Timeline</Typography>
          <Timeline items={defaultOrderTimeline} />
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 1 }}>Track on mobile</Typography>
          <QRCode value={`https://example.com/orders/${orderId}`} />
        </CardContent>
      </Card>
    </Stack>
  );
}
