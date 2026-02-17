import { useMemo, useState } from 'react';
import {
  Button,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Section, StatusPill, Timeline } from '../../components/ui';
import { defaultOrderTimeline } from '../../data/ecommerce';
import { useStore } from '../../store';
import { useToast } from '../../hooks';

export function AdminOrdersPage() {
  const { orders } = useStore();
  const toast = useToast();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const rows = useMemo(() => orders.map((order) => ({
    id: order.id,
    customer: order.shipping?.fullName || 'Guest Customer',
    total: order.total,
    status: order.status,
    createdAt: new Date(order.createdAt).toLocaleString(),
  })), [orders]);

  const columns = [
    { field: 'id', headerName: 'Order ID', minWidth: 120 },
    { field: 'customer', headerName: 'Customer', flex: 1, minWidth: 180 },
    { field: 'createdAt', headerName: 'Created', minWidth: 170 },
    { field: 'total', headerName: 'Total', minWidth: 100, valueFormatter: ({ value }) => `$${Number(value).toFixed(2)}` },
    {
      field: 'status',
      headerName: 'Status',
      minWidth: 140,
      renderCell: (params) => <StatusPill status={params.value === 'Shipped' ? 'success' : 'info'} label={params.value} size="small" />,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      minWidth: 260,
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" onClick={() => { setSelectedOrder(params.row); }}>View Timeline</Button>
          <Button size="small" onClick={() => toast({ title: `${params.row.id} marked shipped`, status: 'success' })}>Mark Shipped</Button>
          <Button size="small" color="error" onClick={() => toast({ title: `${params.row.id} refund requested`, status: 'warning' })}>Refund</Button>
        </Stack>
      ),
    },
  ];

  return (
    <Stack spacing={2.5}>
      <Section title="Admin Orders" subtitle="Order table with activity timeline actions." />

      {rows.length ? (
        <DataGrid
          rows={rows}
          columns={columns}
          disableRowSelectionOnClick
          pageSizeOptions={[5, 10, 20]}
          initialState={{ pagination: { paginationModel: { pageSize: 10, page: 0 } } }}
          sx={{ bgcolor: 'background.paper', borderRadius: 2, minHeight: 500 }}
        />
      ) : (
        <Card><CardContent><Typography color="text.secondary">No orders yet. Place an order from checkout to populate this table.</Typography></CardContent></Card>
      )}

      <Dialog open={!!selectedOrder} onClose={() => setSelectedOrder(null)} fullWidth maxWidth="sm">
        <DialogTitle>Order Activity Timeline</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 1 }}>Order: {selectedOrder?.id}</Typography>
          <Timeline items={defaultOrderTimeline} />
        </DialogContent>
      </Dialog>
    </Stack>
  );
}
