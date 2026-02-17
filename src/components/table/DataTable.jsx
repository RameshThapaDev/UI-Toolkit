import { useMemo, useState } from 'react';
import {
  Box,
  Checkbox,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MoreVertIcon from '@mui/icons-material/MoreVert';

function compare(a, b, orderBy, order) {
  if (a[orderBy] < b[orderBy]) return order === 'asc' ? -1 : 1;
  if (a[orderBy] > b[orderBy]) return order === 'asc' ? 1 : -1;
  return 0;
}

export function DataTable({ rows = [], columns = [], onEdit, onDelete }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [search, setSearch] = useState('');
  const [orderBy, setOrderBy] = useState(columns[0]?.field || 'id');
  const [order, setOrder] = useState('asc');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selected, setSelected] = useState([]);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [activeRow, setActiveRow] = useState(null);

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    return rows
      .filter((row) =>
        Object.values(row).some((value) => String(value).toLowerCase().includes(query))
      )
      .sort((a, b) => compare(a, b, orderBy, order));
  }, [rows, search, orderBy, order]);

  const paginated = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const toggleSort = (field) => {
    if (field === orderBy) setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    else {
      setOrderBy(field);
      setOrder('asc');
    }
  };

  const toggleRow = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleAll = (checked) => {
    setSelected(checked ? paginated.map((row) => row.id) : []);
  };

  return (
    <Paper sx={{ p: { xs: 1.5, sm: 2 } }}>
      <TextField
        size="small"
        placeholder="Search rows"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 2, width: { xs: '100%', sm: 300 } }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        }}
      />

      {isMobile ? (
        <Stack spacing={1.25}>
          {paginated.map((row) => (
            <Paper key={row.id} variant="outlined" sx={{ p: 1.25 }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Checkbox checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)} size="small" />
                <Typography variant="subtitle2" sx={{ flexGrow: 1 }}>
                  {row[columns[0]?.field]}
                </Typography>
                <IconButton
                  size="small"
                  onClick={(e) => {
                    setMenuAnchor(e.currentTarget);
                    setActiveRow(row);
                  }}
                >
                  <MoreVertIcon fontSize="small" />
                </IconButton>
              </Stack>
              <Divider sx={{ my: 1 }} />
              <Stack spacing={0.75}>
                {columns.slice(1).map((column) => (
                  <Stack key={`${row.id}-${column.field}`} direction="row" justifyContent="space-between" gap={1}>
                    <Typography variant="caption" color="text.secondary">
                      {column.headerName}
                    </Typography>
                    <Typography variant="body2">{row[column.field]}</Typography>
                  </Stack>
                ))}
                {'stock' in row && (
                  <Box>
                    <Chip
                      size="small"
                      label={row.stock}
                      color={row.stock === 'In Stock' ? 'success' : row.stock === 'Low Stock' ? 'warning' : 'default'}
                      variant="outlined"
                    />
                  </Box>
                )}
              </Stack>
            </Paper>
          ))}
        </Stack>
      ) : (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size="small" sx={{ minWidth: 720 }}>
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={paginated.length > 0 && selected.length === paginated.length}
                    indeterminate={selected.length > 0 && selected.length < paginated.length}
                    onChange={(e) => toggleAll(e.target.checked)}
                  />
                </TableCell>
                {columns.map((column) => (
                  <TableCell key={column.field}>
                    <TableSortLabel
                      active={orderBy === column.field}
                      direction={orderBy === column.field ? order : 'asc'}
                      onClick={() => toggleSort(column.field)}
                    >
                      {column.headerName}
                    </TableSortLabel>
                  </TableCell>
                ))}
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginated.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell padding="checkbox">
                    <Checkbox checked={selected.includes(row.id)} onChange={() => toggleRow(row.id)} />
                  </TableCell>
                  {columns.map((column) => (
                    <TableCell key={`${row.id}-${column.field}`}>{row[column.field]}</TableCell>
                  ))}
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        setMenuAnchor(e.currentTarget);
                        setActiveRow(row);
                      }}
                    >
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <TablePagination
        component="div"
        count={filtered.length}
        page={page}
        onPageChange={(_, next) => setPage(next)}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={isMobile ? [5, 10] : [5, 10, 25]}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(Number(e.target.value));
          setPage(0);
        }}
      />

      <Menu anchorEl={menuAnchor} open={!!menuAnchor} onClose={() => setMenuAnchor(null)}>
        <MenuItem
          onClick={() => {
            onEdit?.(activeRow);
            setMenuAnchor(null);
          }}
        >
          Edit
        </MenuItem>
        <MenuItem
          onClick={() => {
            onDelete?.(activeRow);
            setMenuAnchor(null);
          }}
        >
          Delete
        </MenuItem>
      </Menu>
    </Paper>
  );
}
