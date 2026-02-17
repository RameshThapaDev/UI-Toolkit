import { Box, Button, Stack, Typography } from '@mui/material';
import { DataGridTable, DataTable } from '../../components/table';
import { Section, useConfirmDialog, useSnackbar } from '../../components/ui';
import { products, users } from '../../data/mockData';

const productColumns = [
  { field: 'name', headerName: 'Name' },
  { field: 'sku', headerName: 'SKU' },
  { field: 'category', headerName: 'Category' },
  { field: 'price', headerName: 'Price' },
  { field: 'stock', headerName: 'Stock' },
];

const userColumns = [
  { field: 'name', headerName: 'Name', flex: 1, minWidth: 180 },
  { field: 'email', headerName: 'Email', flex: 1, minWidth: 220 },
  { field: 'role', headerName: 'Role', flex: 1, minWidth: 120 },
  { field: 'status', headerName: 'Status', flex: 1, minWidth: 120 },
];

export function TablesPage() {
  const { showSnackbar } = useSnackbar();
  const { confirm } = useConfirmDialog();

  const onDelete = async (row) => {
    const ok = await confirm({
      title: 'Delete row',
      description: `Delete ${row?.name}? This is a demo action only.`,
    });
    if (ok) showSnackbar(`Deleted ${row?.name}`);
  };

  return (
    <Stack spacing={2}>
      <Section
        title="Tables Playground"
        subtitle="Reusable table patterns with realistic mock data."
        rightAction={<Button variant="contained">Export</Button>}
      />

      <Box>
        <Typography variant="h6" gutterBottom>
          Data Table (search/sort/pagination/selection/actions)
        </Typography>
        <DataTable
          rows={products}
          columns={productColumns}
          onEdit={(row) => showSnackbar(`Edit ${row?.name}`, 'info')}
          onDelete={onDelete}
        />
      </Box>

      <Box>
        <Typography variant="h6" gutterBottom>
          Data Grid
        </Typography>
        <DataGridTable rows={users} columns={userColumns} />
      </Box>
    </Stack>
  );
}
