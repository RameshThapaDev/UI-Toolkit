import { useMemo, useState } from 'react';
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  Collapse,
  Container,
  Divider,
  Drawer,
  IconButton,
  InputAdornment,
  List,
  ListSubheader,
  Menu,
  MenuItem,
  Stack,
  TextField,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import PaymentOutlinedIcon from '@mui/icons-material/PaymentOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import ViewQuiltOutlinedIcon from '@mui/icons-material/ViewQuiltOutlined';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import SearchIcon from '@mui/icons-material/Search';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import LoginIcon from '@mui/icons-material/Login';
import AppRegistrationIcon from '@mui/icons-material/AppRegistration';
import DesignServicesOutlinedIcon from '@mui/icons-material/DesignServicesOutlined';
import ViewTimelineOutlinedIcon from '@mui/icons-material/ViewTimelineOutlined';
import LayersOutlinedIcon from '@mui/icons-material/LayersOutlined';
import SportsEsportsOutlinedIcon from '@mui/icons-material/SportsEsportsOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useColorMode, useToast } from '../../hooks';
import { useAuth } from '../../auth';
import { useStore } from '../../store';

const drawerWidth = 260;

export function AppShell() {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [openSections, setOpenSections] = useState({
    toolkit: true,
    ecommerce: true,
    account: true,
  });
  const { mode, toggleColorMode } = useColorMode();
  const { user, isAuthenticated, logout } = useAuth();
  const { cartCount } = useStore();
  const toast = useToast();
  const isOverviewRoute = location.pathname === '/';
  const activeBg = alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.22 : 0.1);
  const activeHoverBg = alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.3 : 0.15);

  const navGroups = useMemo(() => {
    const storefront = [
      { label: 'Ecommerce Home', icon: <StorefrontOutlinedIcon fontSize="small" />, to: '/ecommerce' },
      { label: 'Shop', icon: <ShoppingBagOutlinedIcon fontSize="small" />, to: '/shop' },
      { label: 'Cart', icon: <ShoppingCartOutlinedIcon fontSize="small" />, to: '/cart' },
      { label: 'Checkout', icon: <PaymentOutlinedIcon fontSize="small" />, to: '/checkout' },
    ];

    const account = isAuthenticated
      ? [
          { label: 'Account', icon: <PersonOutlineIcon fontSize="small" />, to: '/account' },
          { label: 'Admin Products', icon: <Inventory2OutlinedIcon fontSize="small" />, to: '/admin/products' },
          { label: 'Admin Orders', icon: <ReceiptLongOutlinedIcon fontSize="small" />, to: '/admin/orders' },
        ]
      : [
          { label: 'Login', icon: <LoginIcon fontSize="small" />, to: '/auth/login' },
          { label: 'Register', icon: <AppRegistrationIcon fontSize="small" />, to: '/auth/register' },
        ];

    const toolkitPrimary = [
      { label: 'Overview', icon: <HomeOutlinedIcon fontSize="small" />, to: '/' },
      { label: 'Components', icon: <ViewQuiltOutlinedIcon fontSize="small" />, to: '/components' },
      { label: 'Forms', icon: <DesignServicesOutlinedIcon fontSize="small" />, to: '/forms' },
      { label: 'Data + Lists', icon: <ViewTimelineOutlinedIcon fontSize="small" />, to: '/data' },
      { label: 'Primitives', icon: <LayersOutlinedIcon fontSize="small" />, to: '/primitives' },
      { label: 'Advanced', icon: <AutoFixHighIcon fontSize="small" />, to: '/advanced' },
      { label: 'Playground', icon: <SportsEsportsOutlinedIcon fontSize="small" />, to: '/playground' },
    ];

    const componentSections = [
      { label: 'Basics', to: '/components?tab=0' },
      { label: 'Form Components', to: '/components?tab=1' },
      { label: 'Feedback', to: '/components?tab=2' },
      { label: 'Data Display', to: '/components?tab=3' },
      { label: 'Navigation', to: '/components?tab=4' },
    ];

    return [
      { key: 'toolkit', label: 'Toolkit', items: toolkitPrimary, children: componentSections },
      { key: 'ecommerce', label: 'Ecommerce', items: storefront },
      { key: 'account', label: 'Account', items: account },
    ];
  }, [isAuthenticated]);

  const handleLogout = async () => {
    await logout();
    setAnchorEl(null);
    toast({ title: 'Signed out', status: 'info' });
    navigate('/auth/login', { replace: true });
  };

  const drawer = (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
      <Toolbar sx={{ px: 2.5 }}>
        <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: '-0.02em' }}>
          UI ToolKit
        </Typography>
      </Toolbar>
      <Divider />

      {navGroups.map((group) => (
        <List
          key={group.label}
          subheader={<ListSubheader sx={{ bgcolor: 'transparent', lineHeight: '34px' }}>{group.label}</ListSubheader>}
          sx={{ p: 1 }}
        >
          {group.items.map((item) => {
            const active = item.to === '/'
              ? location.pathname === '/'
              : location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
            return (
              <Box key={item.to}>
                <Box
                  component={Link}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 1.25,
                    py: 0.9,
                    borderRadius: 1.5,
                    color: active ? 'primary.main' : 'text.secondary',
                    textDecoration: 'none',
                    bgcolor: active ? activeBg : 'transparent',
                    '&:hover': { bgcolor: active ? activeHoverBg : 'action.hover' },
                  }}
                >
                  {item.icon}
                  <Typography variant="body2" sx={{ fontWeight: active ? 600 : 500, flexGrow: 1 }}>{item.label}</Typography>
                  {active && <ChevronRightIcon fontSize="small" />}
                </Box>
              </Box>
            );
          })}
          {group.children?.length ? (
            <>
              <Box
                component="button"
                type="button"
                onClick={() =>
                  setOpenSections((prev) => ({
                    ...prev,
                    [group.key]: !prev[group.key],
                  }))
                }
                sx={{
                  mt: 0.5,
                  width: '100%',
                  border: 0,
                  bgcolor: 'transparent',
                  color: 'text.secondary',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 1.25,
                  py: 0.7,
                  borderRadius: 1.25,
                  cursor: 'pointer',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <Typography variant="caption" sx={{ fontWeight: 700, letterSpacing: '0.02em' }}>
                  Component Sections
                </Typography>
                {openSections[group.key] ? <ExpandLessIcon sx={{ fontSize: 16 }} /> : <ExpandMoreIcon sx={{ fontSize: 16 }} />}
              </Box>
              <Collapse in={openSections[group.key]} timeout="auto" unmountOnExit>
                <Stack spacing={0.4} sx={{ mt: 0.5, pl: 1 }}>
                  {group.children.map((child) => {
                    const active = location.pathname === '/components' && location.search === child.to.replace('/components', '');
                    return (
                      <Box
                        key={child.to}
                        component={Link}
                        to={child.to}
                        onClick={() => setMobileOpen(false)}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          px: 1.25,
                          py: 0.65,
                          borderRadius: 1.25,
                          textDecoration: 'none',
                          color: active ? 'primary.main' : 'text.secondary',
                          bgcolor: active ? activeBg : 'transparent',
                          '&:hover': { bgcolor: 'action.hover' },
                        }}
                      >
                        <Typography variant="caption" sx={{ fontWeight: active ? 700 : 500 }}>
                          {child.label}
                        </Typography>
                      </Box>
                    );
                  })}
                </Stack>
              </Collapse>
            </>
          ) : null}
        </List>
      ))}

      <Box sx={{ mt: 'auto', p: 1.5 }}>
        <Divider sx={{ mb: 1 }} />
        <Typography variant="body2" sx={{ fontWeight: 700 }}>{user?.name || 'Guest Shopper'}</Typography>
        <Typography variant="caption" color="text.secondary">{user?.email || 'Sign in for account and admin'}</Typography>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          borderBottom: '1px solid',
          borderColor: 'divider',
          width: { md: isOverviewRoute ? '100%' : `calc(100% - ${drawerWidth}px)` },
          ml: { md: isOverviewRoute ? 0 : `${drawerWidth}px` },
          backdropFilter: 'blur(8px)',
          bgcolor: (t) => (t.palette.mode === 'dark' ? 'rgba(26, 24, 21, 0.74)' : 'rgba(255, 255, 255, 0.84)'),
        }}
      >
        <Toolbar sx={{ gap: 1.5 }}>
          {isMobile && !isOverviewRoute ? <IconButton edge="start" onClick={() => setMobileOpen((v) => !v)}><MenuIcon /></IconButton> : null}

          {isOverviewRoute ? (
            <Stack direction="row" spacing={1} alignItems="center" sx={{ flex: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, letterSpacing: '-0.01em' }}>
                UI ToolKit
              </Typography>
              <Stack direction="row" spacing={0.75} sx={{ ml: 1, display: { xs: 'none', md: 'flex' } }}>
                <Button size="small" variant="text" onClick={() => navigate('/components')}>Components</Button>
                <Button size="small" variant="text" onClick={() => navigate('/forms')}>Forms</Button>
                <Button size="small" variant="text" onClick={() => navigate('/data')}>Data</Button>
                <Button size="small" variant="text" onClick={() => navigate('/advanced')}>Advanced</Button>
              </Stack>
            </Stack>
          ) : (
            <TextField
              size="small"
              placeholder="Search pages"
              sx={{ width: { xs: '100%', sm: 280, lg: 360 }, display: { xs: 'none', sm: 'block' } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          )}

          <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 0.25 }}>
            {!isOverviewRoute ? (
              <>
                <IconButton onClick={() => navigate('/cart')} aria-label="Cart">
                  <Badge color="primary" badgeContent={cartCount}>
                    <ShoppingCartOutlinedIcon />
                  </Badge>
                </IconButton>
                <IconButton>
                  <Badge color="error" badgeContent={2}>
                    <NotificationsOutlinedIcon />
                  </Badge>
                </IconButton>
              </>
            ) : null}
            <IconButton onClick={toggleColorMode} aria-label="Toggle color mode">
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <Avatar sx={{ width: 32, height: 32 }}>{(user?.name || 'U').slice(0, 1)}</Avatar>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {!isOverviewRoute ? (
        <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
          <Drawer
            variant={isMobile ? 'temporary' : 'permanent'}
            open={isMobile ? mobileOpen : true}
            onClose={() => setMobileOpen(false)}
            ModalProps={{ keepMounted: true }}
            sx={{
              '& .MuiDrawer-paper': {
                width: drawerWidth,
                boxSizing: 'border-box',
                borderRight: '1px solid',
                borderColor: 'divider',
                bgcolor: theme.palette.background.default,
              },
            }}
          >
            {drawer}
          </Drawer>
        </Box>
      ) : null}

      <Box component="main" sx={{ flexGrow: 1, width: { md: isOverviewRoute ? '100%' : `calc(100% - ${drawerWidth}px)` } }}>
        <Toolbar />
        <Container maxWidth={isOverviewRoute ? 'lg' : 'xl'} sx={{ py: { xs: 2.5, md: 4 }, px: { xs: 1.5, sm: 2, md: 3 } }}>
          <Outlet />
        </Container>
      </Box>

      <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={() => setAnchorEl(null)}>
        {isAuthenticated ? (
          <>
            <MenuItem onClick={() => { setAnchorEl(null); navigate('/account'); }}>Account</MenuItem>
            <MenuItem onClick={() => { setAnchorEl(null); navigate('/admin/products'); }}>Admin</MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>Sign out</MenuItem>
          </>
        ) : (
          <>
            <MenuItem onClick={() => { setAnchorEl(null); navigate('/auth/login'); }}>Login</MenuItem>
            <MenuItem onClick={() => { setAnchorEl(null); navigate('/auth/register'); }}>Register</MenuItem>
          </>
        )}
      </Menu>
    </Box>
  );
}
