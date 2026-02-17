import { Button, CircularProgress, IconButton, Stack } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import DeleteIcon from '@mui/icons-material/Delete';

export function ButtonSet({ loading = false, onPrimaryClick, onSecondaryClick }) {
  return (
    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
      <Button variant="contained" onClick={onPrimaryClick} startIcon={!loading ? <SaveIcon /> : null}>
        {loading ? <CircularProgress color="inherit" size={18} /> : 'Primary'}
      </Button>
      <Button variant="contained" color="secondary" onClick={onSecondaryClick}>
        Secondary
      </Button>
      <Button variant="outlined">Outlined</Button>
      <Button variant="contained" disabled startIcon={<CircularProgress size={16} color="inherit" />}>
        Loading
      </Button>
      <IconButton color="error" aria-label="delete">
        <DeleteIcon />
      </IconButton>
    </Stack>
  );
}
