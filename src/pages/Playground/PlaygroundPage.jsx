import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControlLabel,
  Grid2,
  LinearProgress,
  Stack,
  Switch,
  Typography,
} from '@mui/material';
import { EmptyState, Section, StatusPill } from '../../components/ui';
import { useColorMode } from '../../hooks';

export function PlaygroundPage() {
  const { mode, toggleColorMode } = useColorMode();
  const [dense, setDense] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <Grid2 container spacing={2}>
      <Grid2 size={{ xs: 12, md: 4 }}>
        <Section title="Playground Controls" subtitle="Try composable toolkit states" card>
          <Stack spacing={1}>
            <FormControlLabel
              control={<Switch checked={mode === 'dark'} onChange={toggleColorMode} />}
              label="Dark mode"
            />
            <FormControlLabel
              control={<Switch checked={dense} onChange={(e) => setDense(e.target.checked)} />}
              label="Dense layout"
            />
            <FormControlLabel
              control={<Switch checked={loading} onChange={(e) => setLoading(e.target.checked)} />}
              label="Simulate loading"
            />
          </Stack>
        </Section>
      </Grid2>

      <Grid2 size={{ xs: 12, md: 8 }}>
        <Section title="Live Preview" subtitle="Reusable parts composed in one card" card>
          <Card variant="outlined">
            <CardContent sx={{ p: dense ? 1.5 : 2.5 }}>
              <Stack spacing={dense ? 1 : 1.75}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Typography variant="h6">Workspace Status</Typography>
                  <StatusPill status="success" label="Healthy" dot variant="soft" />
                </Stack>
                {loading ? <LinearProgress /> : null}
                <Typography color="text.secondary">
                  This card combines status, controls, loading feedback, and actions in a composable preview.
                </Typography>
                <Divider />
                <Stack direction="row" spacing={1}>
                  <Button variant="contained">Primary Action</Button>
                  <Button variant="outlined">Secondary</Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>

          <Box sx={{ mt: 2 }}>
            <EmptyState
              compact
              title="Try different states"
              description="Toggle controls on the left to see how the preview adapts."
            />
          </Box>
        </Section>
      </Grid2>
    </Grid2>
  );
}
