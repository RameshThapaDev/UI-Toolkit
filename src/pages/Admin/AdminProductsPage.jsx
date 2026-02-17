import { useMemo, useState } from 'react';
import { z } from 'zod';
import { Alert, Button, Stack, Typography } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { FormDialog, Section } from '../../components/ui';
import { useAlertDialog, useToast } from '../../hooks';
import { shopCategories } from '../../data/ecommerce';
import { useStore } from '../../store';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  category: z.string().min(1, 'Category required'),
  price: z.coerce.number().positive('Price must be positive'),
  stockCount: z.coerce.number().min(0, 'Stock cannot be negative'),
  brand: z.string().optional(),
  image: z.string().url('Image URL required').or(z.literal('')),
  description: z.string().optional(),
  onSale: z.boolean(),
});

export function AdminProductsPage() {
  const { products, addProduct, deleteProducts } = useStore();
  const openAlert = useAlertDialog();
  const toast = useToast();

  const [selection, setSelection] = useState([]);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const rows = useMemo(() => products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())), [products, query]);

  const columns = [
    { field: 'name', headerName: 'Product', flex: 1, minWidth: 180 },
    { field: 'category', headerName: 'Category', minWidth: 130 },
    { field: 'brand', headerName: 'Brand', minWidth: 130 },
    { field: 'price', headerName: 'Price', minWidth: 100, valueFormatter: ({ value }) => `$${Number(value).toFixed(2)}` },
    { field: 'stockCount', headerName: 'Stock', minWidth: 90 },
  ];

  const handleBulkDelete = async () => {
    if (!selection.length) return;
    const ok = await openAlert({ title: 'Delete selected products', description: `Delete ${selection.length} selected products?`, confirmText: 'Delete', isDestructive: true });
    if (!ok) return;

    await deleteProducts(selection);
    setSelection([]);
    toast({ title: 'Products deleted', status: 'success' });
  };

  return (
    <Stack spacing={2.5}>
      <Section
        title="Admin Products"
        subtitle="Manage products with DataGrid, bulk actions, and Form-in-Dialog."
        rightAction={<Button onClick={() => setOpen(true)}>Add Product</Button>}
      />

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <Button variant="outlined" color="error" onClick={handleBulkDelete} disabled={!selection.length}>Delete Selected</Button>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products"
          style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', width: 260 }}
        />
      </Stack>

      {rows.length ? (
        <DataGrid
          rows={rows}
          columns={columns}
          checkboxSelection
          disableRowSelectionOnClick
          onRowSelectionModelChange={(model) => setSelection(model)}
          pageSizeOptions={[5, 10, 20]}
          initialState={{ pagination: { paginationModel: { pageSize: 10, page: 0 } } }}
          sx={{ bgcolor: 'background.paper', borderRadius: 2, minHeight: 500 }}
        />
      ) : (
        <Alert severity="info" variant="outlined">No products available.</Alert>
      )}

      <FormDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Add Product"
        description="Create a new product in the catalog."
        schema={schema}
        defaultValues={{ name: '', category: '', price: '', stockCount: 0, brand: '', image: '', description: '', onSale: false }}
        submitLabel="Create Product"
        fields={[
          { name: 'name', label: 'Name' },
          { name: 'category', label: 'Category', type: 'select', options: shopCategories.map((c) => ({ value: c, label: c })) },
          { name: 'price', label: 'Price', type: 'number' },
          { name: 'stockCount', label: 'Stock Count', type: 'number' },
          { name: 'brand', label: 'Brand' },
          { name: 'image', label: 'Image URL' },
          { name: 'description', label: 'Description', multiline: true, rows: 3 },
          { name: 'onSale', label: 'Mark as sale item', type: 'checkbox' },
        ]}
        onSubmit={async (payload) => {
          await addProduct(payload);
          toast({ title: 'Product added', status: 'success' });
        }}
      />
    </Stack>
  );
}
