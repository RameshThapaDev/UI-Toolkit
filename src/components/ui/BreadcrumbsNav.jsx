import { Breadcrumbs, Link, Typography } from '@mui/material';

export function BreadcrumbsNav({ items = [] }) {
  return (
    <Breadcrumbs>
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return last ? (
          <Typography key={item.label} color="text.primary">
            {item.label}
          </Typography>
        ) : (
          <Link key={item.label} underline="hover" color="inherit" href={item.href || '#'}>
            {item.label}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
}
