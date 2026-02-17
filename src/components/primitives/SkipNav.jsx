import { Box } from '@mui/material';

const DEFAULT_ID = 'skip-nav-content';

export function SkipNavLink({ children = 'Skip to content', contentId = DEFAULT_ID }) {
  return (
    <Box
      component="a"
      href={`#${contentId}`}
      sx={{
        position: 'fixed',
        top: 10,
        left: 10,
        px: 1.25,
        py: 0.75,
        borderRadius: 1,
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        color: 'text.primary',
        textDecoration: 'none',
        transform: 'translateY(-140%)',
        zIndex: 2000,
        '&:focus': {
          transform: 'translateY(0)',
        },
      }}
    >
      {children}
    </Box>
  );
}

export function SkipNavContent({ children, id = DEFAULT_ID, ...props }) {
  return (
    <Box id={id} tabIndex={-1} {...props}>
      {children}
    </Box>
  );
}
