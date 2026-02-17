import {
  Box,
  Button,
  Card,
  CardContent,
  Grid2,
  Stack,
  Typography,
  Link as MuiLink,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { Marquee, QRCode, Section } from '../../components/ui';

const highlights = [
  {
    title: 'Forms Toolkit',
    description: 'RHF + Zod wrappers with production-ready validation and UX patterns.',
  },
  {
    title: 'Data Components',
    description: 'DataTable + DataGrid, list patterns, search highlight, and pagination.',
  },
  {
    title: 'Feedback Patterns',
    description: 'Toasts, alerts, loading states, dialogs, and confirm flows.',
  },
  {
    title: 'Layout Primitives',
    description: 'Center, Stack helpers, geometry primitives, and accessibility utilities.',
  },
  {
    title: 'Advanced Set',
    description: 'Carousel, TreeView, Timeline, QR, Marquee, HoverCard and more.',
  },
];

export function DashboardPage() {
  return (
    <Stack spacing={2.5}>
      <Card sx={{ overflow: 'hidden' }}>
        <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
          <Stack spacing={2} alignItems="flex-start">
            <Typography variant="overline" color="primary.main">
              React 18 + MUI v6 UI Toolkit
            </Typography>
            <Typography variant="h3" sx={{ maxWidth: 760 }}>
              Build modern admin interfaces with a reusable design system.
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 720 }}>
              A polished, production-style component library and demo website with forms, data views, feedback patterns,
              primitives, and advanced interactive components.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
              <Button variant="contained" component={RouterLink} to="/components">
                Explore Components
              </Button>
              <Button variant="outlined" component={RouterLink} to="/ecommerce">
                Open Ecommerce Demo
              </Button>
              <Button variant="outlined" component={RouterLink} to="/advanced">
                View Advanced Demos
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <Section title="Toolkit Highlights" subtitle="Curated modules for real product work" card>
        <Grid2 container spacing={1.5}>
          {highlights.map((item) => (
            <Grid2 key={item.title} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid2>
          ))}
        </Grid2>
      </Section>

      <Section title="Trusted by Teams" subtitle="Marquee respects reduced-motion preferences" card>
        <Marquee items={['Northstar', 'Apex Labs', 'Orchid', 'BlueHill', 'Horizon', 'Craftline']} speed={20} />
      </Section>

      <Section
        title="Scan to View Docs"
        subtitle="A small QR CTA section for the toolkit site"
        card
      >
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ xs: 'flex-start', sm: 'center' }}>
          <QRCode value="https://example.com/docs/ui-toolkit" size={140} />
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              UI Toolkit Docs Preview
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 1.25 }}>
              Scan this QR to open docs quickly on your phone.
            </Typography>
            <Button variant="outlined" component={RouterLink} to="/playground">
              Open Playground
            </Button>
          </Box>
        </Stack>
      </Section>

      <Box
        component="footer"
        sx={{
          py: 2,
          borderTop: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 1,
        }}
      >
        <Typography variant="caption" color="text.secondary">
          © {new Date().getFullYear()} UI Toolkit Demo
        </Typography>
        <Stack direction="row" spacing={1.5}>
          <MuiLink component={RouterLink} to="/components" underline="hover" variant="caption">
            Components
          </MuiLink>
          <MuiLink component={RouterLink} to="/forms" underline="hover" variant="caption">
            Forms
          </MuiLink>
          <MuiLink component={RouterLink} to="/advanced" underline="hover" variant="caption">
            Advanced
          </MuiLink>
        </Stack>
      </Box>
    </Stack>
  );
}
