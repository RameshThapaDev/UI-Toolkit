import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  IconButton,
  Stack,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

function resolveSlidesPerView(value, breakpoints, checks) {
  if (typeof value === 'number') return value;
  if (!value || typeof value !== 'object') return 1;

  for (let i = checks.length - 1; i >= 0; i -= 1) {
    const bp = checks[i];
    if (breakpoints[bp] && value[bp] !== undefined) return value[bp];
  }

  return value.xs || 1;
}

export function Carousel({
  items = [],
  renderItem,
  slidesPerView = { xs: 1, md: 2, lg: 3 },
  gap = 2,
  autoplay = false,
  interval = 4000,
  pauseOnHover = true,
  height,
}) {
  const theme = useTheme();
  const upSm = useMediaQuery(theme.breakpoints.up('sm'));
  const upMd = useMediaQuery(theme.breakpoints.up('md'));
  const upLg = useMediaQuery(theme.breakpoints.up('lg'));
  const upXl = useMediaQuery(theme.breakpoints.up('xl'));

  const perView = resolveSlidesPerView(slidesPerView, { xs: true, sm: upSm, md: upMd, lg: upLg, xl: upXl }, ['xs', 'sm', 'md', 'lg', 'xl']);
  const containerRef = useRef(null);
  const [activePage, setActivePage] = useState(0);
  const [hovered, setHovered] = useState(false);

  const pageCount = useMemo(() => Math.max(1, Math.ceil(items.length / perView)), [items.length, perView]);

  const scrollByPage = (dir) => {
    const node = containerRef.current;
    if (!node) return;
    node.scrollBy({ left: dir * node.clientWidth, behavior: 'smooth' });
  };

  const scrollToPage = (page) => {
    const node = containerRef.current;
    if (!node) return;
    node.scrollTo({ left: page * node.clientWidth, behavior: 'smooth' });
  };

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const onScroll = () => {
      const page = Math.round(node.scrollLeft / Math.max(node.clientWidth, 1));
      setActivePage(page);
    };

    node.addEventListener('scroll', onScroll, { passive: true });
    return () => node.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!autoplay || pageCount <= 1 || (pauseOnHover && hovered)) return;

    const timer = window.setInterval(() => {
      setActivePage((prev) => {
        const next = prev + 1 >= pageCount ? 0 : prev + 1;
        scrollToPage(next);
        return next;
      });
    }, interval);

    return () => window.clearInterval(timer);
  }, [autoplay, pageCount, hovered, interval, pauseOnHover]);

  if (!items.length) return null;

  return (
    <Stack spacing={1.25}>
      <Box
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        sx={{ position: 'relative' }}
      >
        <Box
          ref={containerRef}
          sx={{
            overflowX: 'auto',
            display: 'flex',
            gap,
            scrollSnapType: 'x mandatory',
            px: 0.5,
            py: 0.5,
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {items.map((item, index) => (
            <Box
              key={item.id || index}
              sx={{
                flex: `0 0 calc((100% - ${(perView - 1) * theme.spacing(gap).replace('px', '')}px) / ${perView})`,
                scrollSnapAlign: 'start',
                minWidth: 0,
                height,
              }}
            >
              {renderItem ? renderItem(item, index) : item}
            </Box>
          ))}
        </Box>

        {pageCount > 1 ? (
          <>
            <IconButton
              size="small"
              onClick={() => scrollByPage(-1)}
              sx={{
                position: 'absolute',
                top: '50%',
                left: 8,
                transform: 'translateY(-50%)',
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <ChevronLeftIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => scrollByPage(1)}
              sx={{
                position: 'absolute',
                top: '50%',
                right: 8,
                transform: 'translateY(-50%)',
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <ChevronRightIcon fontSize="small" />
            </IconButton>
          </>
        ) : null}
      </Box>

      {pageCount > 1 ? (
        <Stack direction="row" spacing={0.75} justifyContent="center">
          {Array.from({ length: pageCount }).map((_, idx) => (
            <Box
              key={idx}
              onClick={() => scrollToPage(idx)}
              sx={{
                width: idx === activePage ? 20 : 8,
                height: 8,
                borderRadius: 999,
                bgcolor: idx === activePage ? 'primary.main' : 'divider',
                cursor: 'pointer',
                transition: 'all 180ms ease',
              }}
            />
          ))}
        </Stack>
      ) : null}
    </Stack>
  );
}
