import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Grid2,
  Link as MuiLink,
  Pagination,
  Skeleton,
  Stack,
  Tab,
  Tabs,
  Tooltip,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import {
  AccordionList,
  BreadcrumbsNav,
  ButtonSet,
  ChipSelector,
  Collapsible,
  EmptyState,
  HoverCard,
  Section,
  StatusPill,
  TabbedCard,
} from '../../components/ui';
import { roles, skills } from '../../data/mockData';

const tabs = ['Basics', 'Forms', 'Feedback', 'Data Display', 'Navigation'];

export function ComponentsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tab, setTab] = useState(0);
  const [selectedSkills, setSelectedSkills] = useState(['React']);

  useEffect(() => {
    const nextTab = Number(searchParams.get('tab'));
    if (Number.isInteger(nextTab) && nextTab >= 0 && nextTab < tabs.length) {
      setTab(nextTab);
    }
  }, [searchParams]);

  const handleTabChange = (_, value) => {
    setTab(value);
    setSearchParams({ tab: String(value) }, { replace: true });
  };

  return (
    <Stack spacing={2.5}>
      <Section
        title="Components Gallery"
        subtitle="Curated examples of reusable toolkit building blocks."
      />

      <Card>
        <CardContent sx={{ pb: 0 }}>
          <Tabs
            value={tab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            aria-label="Component gallery tabs"
          >
            {tabs.map((item) => <Tab key={item} label={item} />)}
          </Tabs>
        </CardContent>
      </Card>

      {tab === 0 && (
        <Grid2 container spacing={2}>
          <Grid2 size={{ xs: 12, lg: 6 }}>
            <Section title="Basics" subtitle="Buttons, typography, cards, links, tooltips" card>
              <ButtonSet />
              <Divider />
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h5">Headline</Typography>
                  <Typography variant="body2" color="text.secondary">Body copy with clean hierarchy.</Typography>
                </CardContent>
              </Card>
              <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'action.hover' }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <MuiLink component={RouterLink} to="/forms" underline="hover">Internal Link</MuiLink>
                  <MuiLink href="https://mui.com" target="_blank" rel="noopener" underline="hover">External Link</MuiLink>
                  <Tooltip title="Helpful hint">
                    <Typography component="span" color="text.secondary" sx={{ cursor: 'help' }}>Hover me</Typography>
                  </Tooltip>
                </Stack>
              </Box>
            </Section>
          </Grid2>
          <Grid2 size={{ xs: 12, lg: 6 }}>
            <Section title="Hover + Collapse" subtitle="Interactive polished patterns" card>
              <HoverCard
                trigger={<Chip label="@ava_j" clickable />}
                title="Ava Johnson"
                description="Design system lead and frontend engineer."
                actionLabel="Open Profile"
              />
              <Collapsible title="What is this kit?" defaultOpen>
                <Typography variant="body2" color="text.secondary">
                  A curated React + MUI toolkit with reusable patterns for dashboards and SaaS apps.
                </Typography>
              </Collapsible>
              <AccordionList
                items={[
                  { title: 'Consistency', content: 'Shared spacing, typography, and reusable component APIs.' },
                  { title: 'Speed', content: 'Copy-ready components reduce repeated UI setup.' },
                ]}
              />
            </Section>
          </Grid2>
        </Grid2>
      )}

      {tab === 1 && (
        <Section title="Forms Preview" subtitle="Field wrappers and selection patterns" card>
          <Grid2 container spacing={2}>
            <Grid2 size={{ xs: 12, md: 6 }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Role Select Options</Typography>
                  <Stack direction="row" spacing={1} sx={{ mt: 1 }} flexWrap="wrap" useFlexGap>
                    {roles.map((role) => <Chip key={role.value} label={role.label} />)}
                  </Stack>
                </CardContent>
              </Card>
            </Grid2>
            <Grid2 size={{ xs: 12, md: 6 }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Chip Selector</Typography>
                  <ChipSelector
                    items={skills}
                    selected={selectedSkills}
                    onToggle={(item) =>
                      setSelectedSkills((prev) => (prev.includes(item) ? prev.filter((v) => v !== item) : [...prev, item]))
                    }
                    onDelete={(item) => setSelectedSkills((prev) => prev.filter((v) => v !== item))}
                  />
                </CardContent>
              </Card>
            </Grid2>
          </Grid2>
          <Button variant="outlined" component={RouterLink} to="/forms">Open full Forms page</Button>
        </Section>
      )}

      {tab === 2 && (
        <Section title="Feedback" subtitle="Alerts, progress, and loading skeletons" card>
          <Stack spacing={1.25}>
            <Alert severity="success" variant="outlined">Saved successfully</Alert>
            <Alert severity="info" variant="outlined">New update available</Alert>
            <Alert severity="warning" variant="outlined">Storage running low</Alert>
            <Alert severity="error" variant="outlined" action={<Button color="inherit" size="small">Retry</Button>}>
              Sync failed
            </Alert>
          </Stack>
          <Divider />
          <Stack direction="row" spacing={2} alignItems="center">
            <CircularProgress size={24} />
            <Button disabled startIcon={<CircularProgress size={14} color="inherit" />}>Saving</Button>
          </Stack>
          <Stack spacing={1}>
            <Skeleton variant="text" />
            <Skeleton variant="rounded" height={80} />
          </Stack>
        </Section>
      )}

      {tab === 3 && (
        <Grid2 container spacing={2}>
          <Grid2 size={{ xs: 12, md: 6 }}>
            <Section title="Status + Chips" subtitle="Status pills and compact labels" card>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <StatusPill status="success" label="Active" dot />
                <StatusPill status="warning" label="Pending" variant="outlined" dot />
                <StatusPill status="error" label="Blocked" variant="filled" />
                <Chip label="Marketing" />
                <Chip label="Engineering" />
              </Stack>
            </Section>
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <Section title="Empty State" subtitle="No-data fallbacks" card>
              <EmptyState
                compact
                title="No results"
                description="Try changing filters or creating a new item."
                primaryAction={{ label: 'Create Item', onClick: () => {} }}
                secondaryAction={{ label: 'Reset', variant: 'outlined', onClick: () => {} }}
              />
            </Section>
          </Grid2>

          <Grid2 size={{ xs: 12 }}>
            <Section title="Pagination" subtitle="Basic page controls" card>
              <Pagination count={10} shape="rounded" color="primary" />
            </Section>
          </Grid2>
        </Grid2>
      )}

      {tab === 4 && (
        <Section title="Navigation Patterns" subtitle="Breadcrumbs, tabbed surfaces, and route links" card>
          <BreadcrumbsNav
            items={[
              { label: 'Home', href: '/' },
              { label: 'Components', href: '/components' },
              { label: 'Navigation' },
            ]}
          />
          <TabbedCard
            tabs={[
              { label: 'Overview', content: <Typography color="text.secondary">Tab content area for routed sections.</Typography> },
              { label: 'Docs', content: <Typography color="text.secondary">Use tabs to organize related content.</Typography> },
            ]}
          />
          <Button component={RouterLink} to="/advanced" variant="outlined">Open Advanced Page</Button>
        </Section>
      )}
    </Stack>
  );
}
