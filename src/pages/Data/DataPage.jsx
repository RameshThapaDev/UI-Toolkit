import { useMemo, useState } from 'react';
import {
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid2,
  IconButton,
  Pagination,
  Stack,
  Switch,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import EditIcon from '@mui/icons-material/Edit';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { DataGridTable, DataTable } from '../../components/table';
import { Highlight, InfoList, Section, useConfirmDialog } from '../../components/ui';
import { useToast } from '../../hooks';
import { products, users } from '../../data/mockData';

const productColumns = [
  { field: 'name', headerName: 'Name' },
  { field: 'sku', headerName: 'SKU' },
  { field: 'category', headerName: 'Category' },
  { field: 'price', headerName: 'Price' },
  { field: 'stock', headerName: 'Stock' },
];

const userColumns = [
  { field: 'name', headerName: 'Name', flex: 1, minWidth: 160 },
  { field: 'email', headerName: 'Email', flex: 1, minWidth: 220 },
  { field: 'role', headerName: 'Role', flex: 1, minWidth: 130 },
  { field: 'status', headerName: 'Status', flex: 1, minWidth: 120 },
];

export function DataPage() {
  const toast = useToast();
  const { confirm } = useConfirmDialog();
  const [search, setSearch] = useState('');
  const [usersPage, setUsersPage] = useState(1);
  const [settingsState, setSettingsState] = useState({
    emailAlerts: true,
    pushAlerts: false,
    weeklyDigest: true,
  });

  const filteredUsers = useMemo(() => {
    const q = search.toLowerCase();
    return users.filter((u) => [u.name, u.email, u.role, u.status].some((v) => String(v).toLowerCase().includes(q)));
  }, [search]);

  const pageSize = 4;
  const pagedUsers = filteredUsers.slice((usersPage - 1) * pageSize, usersPage * pageSize);

  const settingsItems = [
    {
      id: 'emailAlerts',
      primary: 'Email alerts',
      secondary: 'Receive system updates by email',
      icon: <SettingsIcon fontSize="small" />,
      secondaryAction: (
        <Switch
          size="small"
          checked={settingsState.emailAlerts}
          onChange={(e) => setSettingsState((prev) => ({ ...prev, emailAlerts: e.target.checked }))}
        />
      ),
    },
    {
      id: 'pushAlerts',
      primary: 'Push alerts',
      secondary: 'Desktop/browser push notifications',
      icon: <SettingsIcon fontSize="small" />,
      secondaryAction: (
        <Switch
          size="small"
          checked={settingsState.pushAlerts}
          onChange={(e) => setSettingsState((prev) => ({ ...prev, pushAlerts: e.target.checked }))}
        />
      ),
    },
    {
      id: 'weeklyDigest',
      primary: 'Weekly digest',
      secondary: 'Send summary every Monday',
      icon: <SettingsIcon fontSize="small" />,
      secondaryAction: (
        <Switch
          size="small"
          checked={settingsState.weeklyDigest}
          onChange={(e) => setSettingsState((prev) => ({ ...prev, weeklyDigest: e.target.checked }))}
        />
      ),
    },
  ];

  const userItems = pagedUsers.map((user) => ({
    id: user.id,
    avatarFallback: user.name[0],
    primary: user.name,
    secondary: user.email,
    secondaryAction: (
      <Chip
        size="small"
        label={user.status}
        color={user.status === 'Active' ? 'success' : 'default'}
        variant="outlined"
      />
    ),
  }));

  return (
    <Stack spacing={2.5}>
      <Section
        title="Data + Lists"
        subtitle="Data tables, DataGrid, list patterns, and search highlight demos."
        rightAction={<Button variant="contained">Export CSV</Button>}
      />

      <Section title="Data Table" subtitle="Search, sorting, pagination, selection, and actions" card>
        <DataTable
          rows={products}
          columns={productColumns}
          onEdit={(row) => toast({ title: `Edit ${row?.name}`, status: 'info' })}
          onDelete={async (row) => {
            const ok = await confirm({ title: 'Delete row', description: `Delete ${row?.name}?` });
            toast({ title: ok ? 'Deleted' : 'Cancelled', status: ok ? 'success' : 'info' });
          }}
        />
      </Section>

      <Section title="Data Grid" subtitle="MUI X DataGrid with responsive settings" card>
        <DataGridTable rows={users} columns={userColumns} />
      </Section>

      <Grid2 container spacing={2}>
        <Grid2 size={{ xs: 12, md: 5 }}>
          <Section title="Settings List" subtitle="InfoList with right actions" card>
            <InfoList items={settingsItems} dividers dense />
          </Section>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 7 }}>
          <Section title="Users List" subtitle="Avatar rows + client pagination" card>
            <InfoList
              items={userItems}
              dividers
              clickable
              onItemClick={(item) => toast({ title: item.primary, description: 'User row opened', status: 'info' })}
              rightAction={(item) => (
                <Stack direction="row" spacing={0.5}>
                  <Tooltip title="Edit">
                    <IconButton size="small" onClick={(e) => { e.stopPropagation(); toast({ title: `Edit ${item.primary}`, status: 'info' }); }}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton size="small" color="error" onClick={(e) => { e.stopPropagation(); toast({ title: `Delete ${item.primary}`, status: 'warning' }); }}>
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Stack>
              )}
            />
            <Divider sx={{ my: 1.5 }} />
            <Stack direction="row" justifyContent="center">
              <Pagination
                size="small"
                page={usersPage}
                count={Math.max(1, Math.ceil(filteredUsers.length / pageSize))}
                onChange={(_, p) => setUsersPage(p)}
              />
            </Stack>
          </Section>
        </Grid2>
      </Grid2>

      <Section title="Highlight Search" subtitle="Live term highlighting in result cards" card>
        <TextField
          label="Search users"
          size="small"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setUsersPage(1);
          }}
          placeholder="Try: admin, ava, inactive"
          sx={{ maxWidth: 360 }}
        />

        <Grid2 container spacing={1.25}>
          {filteredUsers.slice(0, 6).map((user) => (
            <Grid2 key={user.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card variant="outlined">
                <CardContent sx={{ py: 1.25 }}>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    <Highlight text={user.name} query={search} />
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    <Highlight text={`${user.email} • ${user.role} • ${user.status}`} query={search} />
                  </Typography>
                </CardContent>
              </Card>
            </Grid2>
          ))}
        </Grid2>
      </Section>
    </Stack>
  );
}
