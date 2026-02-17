import { Box, useMediaQuery, useTheme } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';

export function DataGridTable({ rows = [], columns = [] }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        height: isMobile ? 520 : 460,
        width: '100%',
        bgcolor: 'background.paper',
        borderRadius: 2,
        overflowX: 'auto',
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns.map((column) => ({
          ...column,
          minWidth: column.minWidth || 140,
          flex: isMobile ? undefined : column.flex || 1,
        }))}
        checkboxSelection
        disableRowSelectionOnClick
        pageSizeOptions={isMobile ? [5, 10] : [5, 10, 20]}
        initialState={{ pagination: { paginationModel: { pageSize: isMobile ? 5 : 10, page: 0 } } }}
        density={isMobile ? 'compact' : 'standard'}
        sx={{ border: 0, minWidth: isMobile ? 640 : 'auto' }}
      />
    </Box>
  );
}
