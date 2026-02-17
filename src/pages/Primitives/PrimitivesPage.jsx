import { useRef, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Drawer,
  Grid2,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { CodePreview, Section } from '../../components/ui';
import {
  AspectRatio,
  Center,
  Circle,
  HStack,
  SkipNavContent,
  SkipNavLink,
  Spacer,
  Square,
  VStack,
  VisuallyHidden,
  Wrap,
  WrapItem,
} from '../../components/primitives';
import {
  useAlertDialog,
  useBoolean,
  useBreakpointValue,
  useClipboard,
  useColorMode,
  useColorModeValue,
  useDisclosure,
  useToast,
  useOutsideClick,
} from '../../hooks';
import { focusRing } from '../../utils/focusRing';

export function PrimitivesPage() {
  const toast = useToast();
  const openAlert = useAlertDialog();
  const { mode, toggleColorMode } = useColorMode();

  const dialog = useDisclosure();
  const drawer = useDisclosure();

  const [isOn, bool] = useBoolean(false);
  const { copy, hasCopied } = useClipboard();

  const outsideRef = useRef(null);
  const [outsideMsg, setOutsideMsg] = useState('Click outside the box to trigger handler');
  useOutsideClick({ ref: outsideRef, handler: () => setOutsideMsg('Outside click detected') });

  const responsiveLabel = useBreakpointValue({ xs: 'Mobile', sm: 'Small tablet', md: 'Tablet', lg: 'Desktop', xl: 'Large desktop' });
  const colorModeChip = useColorModeValue('Light mode active', 'Dark mode active');

  const handleDelete = async () => {
    const confirmed = await openAlert({
      title: 'Delete project',
      description: 'This action cannot be undone. Please confirm deletion.',
      confirmText: 'Delete',
      cancelText: 'Cancel',
      isDestructive: true,
    });

    toast({
      title: confirmed ? 'Deleted' : 'Cancelled',
      description: confirmed ? 'Project removed successfully.' : 'No changes made.',
      status: confirmed ? 'success' : 'info',
      position: 'top-right',
      variant: 'outlined',
    });
  };

  return (
    <Stack spacing={2.5}>
      <SkipNavLink />
      <Section
        title="Chakra-like Primitives"
        subtitle="MUI-based ergonomic primitives, hooks, and accessibility utilities."
        rightAction={(
          <HStack spacing={1}>
            <Chip label={colorModeChip} size="small" />
            <Button
              variant="outlined"
              startIcon={mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
              onClick={toggleColorMode}
              sx={focusRing()}
            >
              Toggle Mode
            </Button>
          </HStack>
        )}
      />

      <SkipNavContent>
        <Grid2 container spacing={2}>
          <Grid2 size={{ xs: 12, md: 6 }}>
            <Section title="Layout Primitives" subtitle="Center, HStack, VStack, Wrap, Spacer" card>
              <Center minH={90} sx={{ bgcolor: 'action.hover', borderRadius: 2 }}>
                <Chip label="Center" />
              </Center>

              <HStack spacing={1} sx={{ p: 1.5, bgcolor: 'action.hover', borderRadius: 2 }}>
                <Chip label="Left" size="small" />
                <Spacer />
                <Chip label="Spacer" size="small" color="primary" />
                <Chip label="Right" size="small" />
              </HStack>

              <VStack spacing={1} align="stretch">
                <Paper sx={{ p: 1.25 }}>VStack item one</Paper>
                <Paper sx={{ p: 1.25 }}>VStack item two</Paper>
              </VStack>

              <Wrap spacing={10}>
                {['Wrap', 'WrapItem', 'Responsive', 'Reusable'].map((item) => (
                  <WrapItem key={item}>
                    <Chip label={item} />
                  </WrapItem>
                ))}
              </Wrap>

              <CodePreview
                title="Primitives Layout Example"
                explanation="Use these wrappers for quick and readable layout composition."
                code={`<HStack spacing={2}><Chip label="A" /><Spacer /><Chip label="B" /></HStack>\n<VStack spacing={2}><Box /> <Box /></VStack>`}
              />
            </Section>
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <Section title="Geometry Primitives" subtitle="Square, Circle, AspectRatio" card>
              <HStack spacing={2}>
                <Square size={56} sx={{ bgcolor: 'primary.main', color: 'common.white' }}>S</Square>
                <Circle size={56} sx={{ bgcolor: 'secondary.main', color: 'common.white' }}>C</Circle>
              </HStack>

              <AspectRatio ratio={16 / 9} rounded={2} maxW={360}>
                <Box sx={{ width: '100%', height: '100%', bgcolor: 'action.hover', display: 'grid', placeItems: 'center' }}>
                  <Typography variant="body2">16:9 AspectRatio</Typography>
                </Box>
              </AspectRatio>

              <CodePreview
                title="Geometry Example"
                explanation="Square and Circle center content by default. AspectRatio keeps media blocks stable."
                code={`<Square size={56}>S</Square>\n<Circle size={56}>C</Circle>\n<AspectRatio ratio={16/9}><img ... /></AspectRatio>`}
              />
            </Section>
          </Grid2>
        </Grid2>

        <Grid2 container spacing={2}>
          <Grid2 size={{ xs: 12, md: 6 }}>
            <Section title="Overlay Helpers" subtitle="useDisclosure + AlertDialog promise pattern" card>
              <HStack spacing={1} wrap>
                <Button variant="outlined" onClick={dialog.onOpen}>Open Dialog</Button>
                <Button variant="outlined" onClick={drawer.onOpen}>Open Drawer</Button>
                <Button color="error" onClick={handleDelete} startIcon={<DeleteForeverIcon />}>Destructive AlertDialog</Button>
              </HStack>

              <Dialog open={dialog.isOpen} onClose={dialog.onClose} fullWidth maxWidth="xs">
                <DialogTitle>Disclosure Dialog</DialogTitle>
                <DialogContent>
                  <Typography color="text.secondary">Managed by `useDisclosure`.</Typography>
                </DialogContent>
                <DialogActions>
                  <Button onClick={dialog.onClose}>Close</Button>
                </DialogActions>
              </Dialog>

              <Drawer anchor="right" open={drawer.isOpen} onClose={drawer.onClose}>
                <Box sx={{ width: 280, p: 2 }}>
                  <Typography variant="h6" gutterBottom>Disclosure Drawer</Typography>
                  <Typography color="text.secondary" sx={{ mb: 2 }}>Also controlled by `useDisclosure`.</Typography>
                  <Button onClick={drawer.onClose}>Close drawer</Button>
                </Box>
              </Drawer>

              <CodePreview
                title="useDisclosure + useAlertDialog"
                explanation="One hook for open/close state and one promise hook for destructive confirm flows."
                code={`const dialog = useDisclosure();\nconst confirm = useAlertDialog();\n\nconst ok = await confirm({ title: 'Delete', isDestructive: true });`}
              />
            </Section>
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <Section title="Toast + Utility Hooks" subtitle="useToast, useBoolean, useClipboard, useOutsideClick, useBreakpointValue" card>
              <HStack spacing={1} wrap>
                <Button
                  variant="outlined"
                  onClick={() => toast({ title: 'Saved', description: 'Changes synced.', status: 'success', position: 'top-right' })}
                >
                  Toast Success
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => toast({ title: 'Heads up', description: 'Check this warning.', status: 'warning', variant: 'outlined' })}
                >
                  Toast Warning
                </Button>
              </HStack>

              <HStack spacing={1} wrap>
                <Button variant="outlined" onClick={bool.toggle}>Boolean: {String(isOn)}</Button>
                <Button
                  variant="outlined"
                  startIcon={<ContentCopyIcon />}
                  onClick={() => copy('Reusable MUI Toolkit')}
                >
                  {hasCopied ? 'Copied' : 'Copy Text'}
                </Button>
                <Chip label={`Breakpoint: ${responsiveLabel}`} />
              </HStack>

              <Box ref={outsideRef} sx={{ p: 1.5, borderRadius: 2, border: '1px dashed', borderColor: 'divider' }}>
                <Typography variant="body2">{outsideMsg}</Typography>
              </Box>

              <CodePreview
                title="Utility Hooks"
                explanation="Small hooks reduce repeated interaction logic and keep components focused."
                code={`const [flag, { toggle }] = useBoolean(false);\nconst { copy, hasCopied } = useClipboard();\nconst bp = useBreakpointValue({ xs: 'mobile', md: 'desktop' });`}
              />
            </Section>
          </Grid2>
        </Grid2>

        <Grid2 container spacing={2}>
          <Grid2 size={{ xs: 12, md: 6 }}>
            <Section title="Accessibility Utilities" subtitle="VisuallyHidden + SkipNav + FocusRing" card>
              <Button sx={focusRing()}>
                <VisuallyHidden>Accessible hidden label:</VisuallyHidden>
                Focus me (visible ring)
              </Button>
              <Typography variant="body2" color="text.secondary">
                Skip navigation link is active at top-left when focused via keyboard.
              </Typography>
              <CodePreview
                title="A11y Utilities"
                explanation="Use these helpers to improve keyboard flow and screen reader support."
                code={`<SkipNavLink />\n<SkipNavContent>...</SkipNavContent>\n<Button sx={focusRing()}>Action</Button>`}
              />
            </Section>
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <Section title="Color Mode Tokens" subtitle="useColorMode + useColorModeValue" card>
              <HStack spacing={1}>
                <Button onClick={toggleColorMode}>Toggle Color Mode</Button>
                <Chip label={`Current: ${mode}`} />
              </HStack>
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: useColorModeValue('grey.100', 'grey.900'),
                  color: useColorModeValue('grey.900', 'grey.100'),
                }}
              >
                Token surface using useColorModeValue(light, dark)
              </Box>
              <CodePreview
                title="Color Mode Helpers"
                explanation="Toggle light/dark globally and pick values with useColorModeValue."
                code={`const { mode, toggleColorMode } = useColorMode();\nconst bg = useColorModeValue('white', 'grey.900');`}
              />
            </Section>
          </Grid2>
        </Grid2>
      </SkipNavContent>
    </Stack>
  );
}
