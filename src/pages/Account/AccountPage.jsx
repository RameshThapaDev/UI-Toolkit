import { useMemo, useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';
import { Button, Card, CardContent, Grid2, Pagination, Stack, Typography } from '@mui/material';
import { RHFTextField } from '../../components/form';
import { FormErrorSummaryAlert, Section, StatusPill, TreeView } from '../../components/ui';
import { useAuth } from '../../auth';
import { useStore } from '../../store';
import { useToast } from '../../hooks';
import { accountTree } from '../../data/ecommerce';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(6, 'Phone is required'),
});

export function AccountPage() {
  const { user, updateProfile } = useAuth();
  const { orders } = useStore();
  const toast = useToast();

  const [activeNode, setActiveNode] = useState('account-profile');
  const [page, setPage] = useState(1);

  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: { name: user?.name || '', phone: user?.phone || '' },
  });

  const orderPageSize = 5;
  const pagedOrders = useMemo(() => orders.slice((page - 1) * orderPageSize, page * orderPageSize), [orders, page]);

  return (
    <Grid2 container spacing={2}>
      <Grid2 size={{ xs: 12, md: 3 }}>
        <Section title="Account" subtitle="Navigation" card>
          <TreeView nodes={accountTree} defaultExpanded={['account-root']} selected={activeNode} onSelect={(node) => setActiveNode(node.id)} />
        </Section>
      </Grid2>

      <Grid2 size={{ xs: 12, md: 9 }}>
        {activeNode === 'account-profile' ? (
          <Section title="Profile" subtitle="Manage personal details" card>
            <FormProvider {...methods}>
              <Stack spacing={2}>
                <FormErrorSummaryAlert errors={methods.formState.errors} />
                <RHFTextField name="name" label="Name" />
                <RHFTextField name="phone" label="Phone" />
                <Button
                  onClick={methods.handleSubmit(async (values) => {
                    await updateProfile(values);
                    toast({ title: 'Profile updated', status: 'success' });
                  })}
                >
                  Save Profile
                </Button>
              </Stack>
            </FormProvider>
          </Section>
        ) : null}

        {activeNode === 'account-orders' ? (
          <Section title="Orders" subtitle="Recent order history" card>
            <Stack spacing={1}>
              {pagedOrders.length === 0 ? <Typography color="text.secondary">No orders yet.</Typography> : pagedOrders.map((order) => (
                <Card key={order.id} variant="outlined">
                  <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography sx={{ fontWeight: 700 }}>{order.id}</Typography>
                      <StatusPill label={order.status} status={order.status === 'Shipped' ? 'success' : 'info'} />
                    </Stack>
                    <Typography color="text.secondary" variant="body2">Total ${order.total.toFixed(2)}</Typography>
                  </CardContent>
                </Card>
              ))}
            </Stack>
            <Pagination sx={{ mt: 1.5 }} page={page} count={Math.max(1, Math.ceil(orders.length / orderPageSize))} onChange={(_, p) => setPage(p)} />
          </Section>
        ) : null}

        {activeNode === 'account-addresses' ? (
          <Section title="Addresses" subtitle="Address book" card>
            <Typography color="text.secondary">Add and manage addresses in this section (mock UI).</Typography>
          </Section>
        ) : null}
      </Grid2>
    </Grid2>
  );
}
