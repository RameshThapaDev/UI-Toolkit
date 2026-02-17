import {
  Avatar,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid2,
  Link as MuiLink,
  Typography,
} from '@mui/material';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import DataObjectOutlinedIcon from '@mui/icons-material/DataObjectOutlined';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import ViewInArOutlinedIcon from '@mui/icons-material/ViewInArOutlined';
import { Link as RouterLink } from 'react-router-dom';

const pillars = [
  {
    icon: <BuildOutlinedIcon fontSize="small" color="primary" />,
    title: 'Build Fast',
    description: 'Prebuilt UI sections for forms, lists, tables, dialogs, and navigation.',
  },
  {
    icon: <DataObjectOutlinedIcon fontSize="small" color="primary" />,
    title: 'Stay Consistent',
    description: 'Unified tokens, spacing rules, and reusable APIs across pages.',
  },
  {
    icon: <ViewInArOutlinedIcon fontSize="small" color="primary" />,
    title: 'Scale Smoothly',
    description: 'Architecture designed for real products, not one-off demos.',
  },
];

const quickLinks = [
  { label: 'Components Gallery', to: '/components' },
  { label: 'Forms Showcase', to: '/forms' },
  { label: 'Data + Lists', to: '/data' },
  { label: 'Advanced Components', to: '/advanced' },
  { label: 'Ecommerce Demo', to: '/ecommerce' },
  { label: 'Playground', to: '/playground' },
];

const useCases = [
  'SaaS admin dashboards',
  'Ecommerce storefronts + checkout',
  'Internal product tools',
  'Client portals with complex forms',
  'Design system starter projects',
  'Rapid prototyping with production path',
];

export function DashboardPage() {
  return (
    <Grid2 container spacing={{ xs: 2, md: 2.5 }}>
      <Grid2 size={{ xs: 12, lg: 8 }}>
        <Card sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
            <Chip
              icon={<AutoAwesomeOutlinedIcon sx={{ fontSize: 16 }} />}
              label="UI ToolKit Overview"
              color="primary"
              size="small"
              sx={{ mb: 1.25 }}
            />
            <Typography variant="h3" sx={{ maxWidth: 760, mb: 1.25 }}>
              A modern reusable UI toolkit for shipping complete product interfaces.
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 720, mb: 2.5 }}>
              Designed for React + MUI teams that want clean architecture, faster delivery, and a consistent UX from
              overview pages to advanced flows.
            </Typography>
            <Grid2 container spacing={1}>
              <Grid2 size={{ xs: 12, sm: 'auto' }}>
                <Button fullWidth variant="contained" component={RouterLink} to="/components">
                  Start With Components
                </Button>
              </Grid2>
              <Grid2 size={{ xs: 12, sm: 'auto' }}>
                <Button fullWidth variant="outlined" component={RouterLink} to="/forms">
                  Explore Forms
                </Button>
              </Grid2>
              <Grid2 size={{ xs: 12, sm: 'auto' }}>
                <Button fullWidth variant="outlined" component={RouterLink} to="/advanced">
                  Open Advanced
                </Button>
              </Grid2>
            </Grid2>
          </CardContent>
        </Card>
      </Grid2>

      <Grid2 size={{ xs: 12, lg: 4 }}>
        <Card sx={{ borderRadius: 3, height: '100%' }}>
          <CardContent sx={{ p: { xs: 2.25, md: 2.75 } }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.25 }}>
              Quick Navigation
            </Typography>
            <Grid2 container spacing={1}>
              {quickLinks.map((item) => (
                <Grid2 key={item.to} size={12}>
                  <Button fullWidth variant="outlined" component={RouterLink} to={item.to}>
                    {item.label}
                  </Button>
                </Grid2>
              ))}
            </Grid2>
          </CardContent>
        </Card>
      </Grid2>

      {pillars.map((item) => (
        <Grid2 key={item.title} size={{ xs: 12, md: 4 }}>
          <Card variant="outlined" sx={{ borderRadius: 2.5, height: '100%' }}>
            <CardContent sx={{ p: 2 }}>
              <Grid2 container spacing={1} alignItems="center">
                <Grid2 size="auto">{item.icon}</Grid2>
                <Grid2 size="grow">
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {item.title}
                  </Typography>
                </Grid2>
              </Grid2>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {item.description}
              </Typography>
            </CardContent>
          </Card>
        </Grid2>
      ))}

      <Grid2 size={{ xs: 12, md: 7 }}>
        <Card sx={{ borderRadius: 2.5 }}>
          <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
            <Typography variant="h5" sx={{ mb: 0.75 }}>
              Common Uses
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Teams use UI ToolKit to cover full product workflows.
            </Typography>
            <Grid2 container spacing={1}>
              {useCases.map((item) => (
                <Grid2 key={item} size={{ xs: 12, sm: 6 }}>
                  <Card variant="outlined" sx={{ borderRadius: 2 }}>
                    <CardContent sx={{ py: 1.1, '&:last-child': { pb: 1.1 } }}>
                      <Grid2 container spacing={0.75} alignItems="center">
                        <Grid2 size="auto">
                          <TaskAltOutlinedIcon fontSize="small" color="primary" />
                        </Grid2>
                        <Grid2 size="grow">
                          <Typography variant="body2">{item}</Typography>
                        </Grid2>
                      </Grid2>
                    </CardContent>
                  </Card>
                </Grid2>
              ))}
            </Grid2>
          </CardContent>
        </Card>
      </Grid2>

      <Grid2 size={{ xs: 12, md: 5 }}>
        <Card sx={{ borderRadius: 2.5, height: '100%' }}>
          <CardContent sx={{ p: { xs: 2, md: 2.5 } }}>
            <Typography variant="h5" sx={{ mb: 0.75 }}>
              Team Ready
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Built for collaboration between designers and frontend engineers.
            </Typography>
            <Grid2 container spacing={1}>
              <Grid2 size="auto"><Avatar sx={{ width: 34, height: 34 }}>D</Avatar></Grid2>
              <Grid2 size="auto"><Avatar sx={{ width: 34, height: 34 }}>E</Avatar></Grid2>
              <Grid2 size="auto"><Avatar sx={{ width: 34, height: 34 }}>P</Avatar></Grid2>
              <Grid2 size="auto"><Avatar sx={{ width: 34, height: 34 }}>Q</Avatar></Grid2>
            </Grid2>
            <Divider sx={{ my: 2 }} />
            <Typography variant="body2" color="text.secondary">
              Use this toolkit as your base UI foundation and extend it safely as product requirements evolve.
            </Typography>
            <Button sx={{ mt: 1.75 }} variant="contained" component={RouterLink} to="/playground">
              Try Playground
            </Button>
          </CardContent>
        </Card>
      </Grid2>

      <Grid2 size={12}>
        <Card variant="outlined" sx={{ borderRadius: 2.5 }}>
          <CardContent sx={{ py: 1.5 }}>
            <Grid2 container spacing={1} alignItems="center">
              <Grid2 size={{ xs: 12, md: 'grow' }}>
                <Typography variant="caption" color="text.secondary">
                  © {new Date().getFullYear()} UI ToolKit
                </Typography>
              </Grid2>
              <Grid2 size={{ xs: 12, md: 'auto' }}>
                <Grid2 container spacing={1.5}>
                  <Grid2 size="auto">
                    <MuiLink component={RouterLink} to="/components" underline="hover" variant="caption">
                      Components
                    </MuiLink>
                  </Grid2>
                  <Grid2 size="auto">
                    <MuiLink component={RouterLink} to="/forms" underline="hover" variant="caption">
                      Forms
                    </MuiLink>
                  </Grid2>
                  <Grid2 size="auto">
                    <MuiLink component={RouterLink} to="/data" underline="hover" variant="caption">
                      Data
                    </MuiLink>
                  </Grid2>
                  <Grid2 size="auto">
                    <MuiLink component={RouterLink} to="/advanced" underline="hover" variant="caption">
                      Advanced
                    </MuiLink>
                  </Grid2>
                </Grid2>
              </Grid2>
            </Grid2>
          </CardContent>
        </Card>
      </Grid2>
    </Grid2>
  );
}
