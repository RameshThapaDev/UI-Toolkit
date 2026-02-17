import { useMemo, useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid2,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import FolderZipIcon from '@mui/icons-material/FolderZip';
import ImageIcon from '@mui/icons-material/Image';
import DownloadDoneIcon from '@mui/icons-material/DownloadDone';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import BugReportIcon from '@mui/icons-material/BugReport';
import {
  Carousel,
  CodePreview,
  Collapsible,
  EmptyState,
  Highlight,
  HoverCard,
  Marquee,
  QRCode,
  RatingField,
  Section,
  StatusPill,
  Timeline,
  TreeView,
} from '../components/ui';
import { RHFPasswordField, RHFTextField } from '../components/form';
import { useToast } from '../hooks';

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Must include an uppercase letter')
      .regex(/[a-z]/, 'Must include a lowercase letter')
      .regex(/\d/, 'Must include a number')
      .regex(/[^A-Za-z0-9]/, 'Must include a symbol'),
    confirmPassword: z.string().min(1, 'Please confirm the password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

const fileNodes = [
  {
    id: 'src',
    label: 'src',
    icon: <FolderZipIcon fontSize="small" />,
    children: [
      {
        id: 'src-components',
        label: 'components',
        children: [
          { id: 'button', label: 'ButtonSet.jsx' },
          { id: 'card', label: 'CardPattern.jsx' },
        ],
      },
      {
        id: 'src-pages',
        label: 'pages',
        children: [
          { id: 'home', label: 'DashboardPage.jsx' },
          { id: 'advanced', label: 'Advanced.jsx' },
        ],
      },
    ],
  },
  {
    id: 'public',
    label: 'public',
    children: [{ id: 'logo', label: 'logo.svg' }],
  },
];

const featuredCards = [
  { id: 1, title: 'Analytics Dashboard', text: 'Track core product metrics with refined charts and cards.' },
  { id: 2, title: 'Billing Workspace', text: 'Manage plans, invoices, and payments in one clean flow.' },
  { id: 3, title: 'Team Directory', text: 'Browse team members, roles, and permissions quickly.' },
  { id: 4, title: 'Changelog Feed', text: 'Ship updates and keep users informed with timeline cards.' },
];

const imageSlides = [
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
];

const orderTimeline = [
  { id: 1, time: '09:12 AM', title: 'Order placed', description: 'Order #2049 confirmed by customer.', status: 'info' },
  { id: 2, time: '10:08 AM', title: 'Packed in warehouse', description: 'Items packed and quality checked.', status: 'warning' },
  { id: 3, time: '11:35 AM', title: 'Out for delivery', description: 'Courier picked up package.', status: 'success' },
];

const projectTimeline = [
  { id: 1, time: 'Sprint 1', title: 'Foundation setup', description: 'Theme, routing, and base components.', status: 'success', icon: <DownloadDoneIcon sx={{ fontSize: 8 }} /> },
  { id: 2, time: 'Sprint 2', title: 'Advanced primitives', description: 'Added hooks, overlays, and utility primitives.', status: 'info', icon: <RocketLaunchIcon sx={{ fontSize: 8 }} /> },
  { id: 3, time: 'Sprint 3', title: 'Polish and QA', description: 'Accessibility checks and responsive fixes.', status: 'neutral', icon: <BugReportIcon sx={{ fontSize: 8 }} /> },
];

const searchableRows = [
  { id: 1, name: 'Olivia Harper', role: 'Product Designer', location: 'Austin' },
  { id: 2, name: 'Noah Bennett', role: 'Frontend Engineer', location: 'Seattle' },
  { id: 3, name: 'Ava Flores', role: 'Growth Analyst', location: 'Chicago' },
  { id: 4, name: 'Liam Carter', role: 'DevOps Engineer', location: 'Denver' },
];

export function AdvancedPage() {
  const toast = useToast();
  const [rating, setRating] = useState(4.5);
  const [selectedNode, setSelectedNode] = useState(null);
  const [qrText, setQrText] = useState('https://example.com/invite/ABC123');
  const [searchQuery, setSearchQuery] = useState('engineer');

  const methods = useForm({
    resolver: zodResolver(passwordSchema),
    mode: 'onChange',
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const filteredRows = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return searchableRows.filter((row) =>
      [row.name, row.role, row.location].some((value) => value.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  const onPasswordSubmit = methods.handleSubmit((payload) => {
    console.log('Change password payload:', payload);
    toast({
      title: 'Password updated',
      description: 'Your password has been changed successfully.',
      status: 'success',
      position: 'top-right',
    });
    methods.reset();
  });

  return (
    <Stack spacing={2.5}>
      <Section
        title="Advanced UI Toolkit"
        subtitle="Extended reusable components with interactive demos."
        rightAction={<Chip label="MUI v6 + RHF + Zod" variant="outlined" />}
      >
        <Typography variant="caption" color="text.secondary">
          Install note: QR demo uses a lightweight image API endpoint, so no extra package is required.
        </Typography>
      </Section>

      <Grid2 container spacing={2}>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Section title="Rating" subtitle="Input + read-only rating displays" card>
            <RatingField
              label="Product Rating"
              value={rating}
              precision={0.5}
              helperText="Rate your experience"
              onChange={setRating}
            />
            <RatingField
              label="Average Rating"
              value={4.2}
              precision={0.1}
              readOnly
              size="small"
              helperText="Based on 1,248 reviews"
            />
          </Section>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 6 }}>
          <Section title="Hover Card" subtitle="Hover/focus profile preview with action" card>
            <HoverCard
              trigger={(
                <Stack direction="row" spacing={1} alignItems="center" sx={{ width: 'fit-content', cursor: 'pointer' }}>
                  <Avatar sx={{ width: 38, height: 38 }}>JD</Avatar>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>Jane Doe</Typography>
                    <Typography variant="caption" color="text.secondary">@janedoe</Typography>
                  </Box>
                </Stack>
              )}
              title="Jane Doe"
              description="Senior Product Designer focused on design systems and UX quality."
              image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80"
              footer={<Typography variant="caption" color="text.secondary">San Francisco, CA</Typography>}
              actionLabel="View Profile"
              onAction={() => toast({ title: 'Profile opened', status: 'info' })}
            />
          </Section>
        </Grid2>
      </Grid2>

      <Grid2 container spacing={2}>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Section title="Password Input" subtitle="RHF + Zod validation with strength meter" card>
            <FormProvider {...methods}>
              <Stack spacing={1.25} component="form" onSubmit={onPasswordSubmit}>
                <RHFTextField name="currentPassword" label="Current Password" type="password" />
                <RHFPasswordField name="newPassword" label="New Password" />
                <RHFTextField name="confirmPassword" label="Confirm Password" type="password" />
                <Button type="submit" disabled={!methods.formState.isValid || methods.formState.isSubmitting}>
                  Update Password
                </Button>
              </Stack>
            </FormProvider>
          </Section>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 6 }}>
          <Section title="Tree View" subtitle="Reusable file explorer tree" card>
            <TreeView
              nodes={fileNodes}
              defaultExpanded={['src', 'src-components']}
              onSelect={(node) => setSelectedNode(node.label)}
            />
            <Typography variant="caption" color="text.secondary">
              Selected: {selectedNode || 'None'}
            </Typography>
          </Section>
        </Grid2>
      </Grid2>

      <Section title="Carousel" subtitle="Featured cards + image slider" card>
        <Grid2 container spacing={2}>
          <Grid2 size={{ xs: 12, lg: 6 }}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>Featured Cards</Typography>
            <Carousel
              items={featuredCards}
              slidesPerView={{ xs: 1, md: 2 }}
              autoplay
              interval={3600}
              renderItem={(item) => (
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{item.title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>{item.text}</Typography>
                  </CardContent>
                </Card>
              )}
            />
          </Grid2>
          <Grid2 size={{ xs: 12, lg: 6 }}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>Image Carousel</Typography>
            <Carousel
              items={imageSlides}
              slidesPerView={1}
              autoplay
              interval={4200}
              height={220}
              renderItem={(url) => (
                <Box
                  component="img"
                  src={url}
                  alt="Carousel slide"
                  sx={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 2.5 }}
                />
              )}
            />
          </Grid2>
        </Grid2>
      </Section>

      <Grid2 container spacing={2}>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Section title="Collapsible" subtitle="FAQ + code snippet collapsibles" card>
            <Stack spacing={0.5}>
              <Collapsible title="How do I customize theme tokens?" defaultOpen>
                <Typography variant="body2" color="text.secondary">
                  Extend `src/app/theme.js` and keep spacing, radius, and typography centralized.
                </Typography>
              </Collapsible>
              <Divider />
              <Collapsible title="Can I use these components outside this project?">
                <Typography variant="body2" color="text.secondary">
                  Yes. All components are exported through barrel indexes for easy reuse.
                </Typography>
              </Collapsible>
              <Divider />
              <Collapsible title="Show sample snippet" unmountOnExit>
                <CodePreview
                  title="Collapsible usage"
                  explanation="Simple and reusable hide/show block."
                  code={`<Collapsible title=\"More details\">\n  <Typography>Content</Typography>\n</Collapsible>`}
                />
              </Collapsible>
            </Stack>
          </Section>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 6 }}>
          <Section title="Empty State" subtitle="Table/list fallback and search empty state" card>
            <EmptyState
              compact
              title="No orders yet"
              description="Create your first order to get started."
              primaryAction={{ label: 'Create Order', onClick: () => toast({ title: 'Create flow', status: 'info' }) }}
              secondaryAction={{ label: 'Import CSV', variant: 'outlined', onClick: () => toast({ title: 'Import flow', status: 'info' }) }}
            />
            <Divider />
            <EmptyState
              icon={<ImageIcon sx={{ fontSize: 36 }} />}
              title="No matching search results"
              description="Try another keyword or clear filters."
            />
          </Section>
        </Grid2>
      </Grid2>

      <Grid2 container spacing={2}>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Section title="Status Pills" subtitle="Order and user status variants" card>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <StatusPill status="success" label="Active" dot />
              <StatusPill status="warning" label="Pending" variant="outlined" dot />
              <StatusPill status="error" label="Overdue" variant="filled" />
              <StatusPill status="info" label="In Progress" />
              <StatusPill status="neutral" label="Draft" />
            </Stack>
          </Section>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 6 }}>
          <Section title="Marquee" subtitle="Trusted-by scrolling row with reduced motion support" card>
            <Marquee
              items={['Acme', 'Northstar', 'CloudYard', 'Orbit', 'Luminate', 'Pixel Forge']}
              speed={18}
              renderItem={(item) => <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{item}</Typography>}
            />
          </Section>
        </Grid2>
      </Grid2>

      <Grid2 container spacing={2}>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Section title="QR Code" subtitle="Static invite link + dynamic user input" card>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ xs: 'flex-start', sm: 'center' }}>
              <QRCode value="https://example.com/invite/ABC123" />
              <Stack spacing={1} sx={{ width: '100%' }}>
                <TextField
                  label="QR Value"
                  value={qrText}
                  onChange={(event) => setQrText(event.target.value)}
                  helperText="Update text or URL to regenerate QR"
                />
                <QRCode value={qrText} size={120} includeMargin={false} />
              </Stack>
            </Stack>
          </Section>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 6 }}>
          <Section title="Timeline" subtitle="Order activity and project milestones" card>
            <Typography variant="subtitle2">Order activity</Typography>
            <Timeline items={orderTimeline} />
            <Divider />
            <Typography variant="subtitle2">Project milestones</Typography>
            <Timeline items={projectTimeline} />
          </Section>
        </Grid2>
      </Grid2>

      <Section title="Highlight" subtitle="Search term highlighting in list preview" card>
        <TextField
          label="Search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Try: engineer, austin, product"
          sx={{ maxWidth: 380 }}
        />

        <Stack spacing={1}>
          {filteredRows.length ? filteredRows.map((row) => (
            <Card key={row.id} variant="outlined">
              <CardContent sx={{ py: 1.25 }}>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  <Highlight text={row.name} query={searchQuery} />
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  <Highlight text={`${row.role} • ${row.location}`} query={searchQuery} />
                </Typography>
              </CardContent>
            </Card>
          )) : (
            <EmptyState compact title="No records found" description="Try another query." />
          )}
        </Stack>
      </Section>
    </Stack>
  );
}
