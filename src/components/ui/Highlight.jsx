import { Fragment, useMemo } from 'react';
import { Box } from '@mui/material';

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function Highlight({
  text = '',
  query,
  caseSensitive = false,
  highlightSx,
}) {
  const terms = useMemo(() => {
    if (!query) return [];
    if (Array.isArray(query)) return query.filter(Boolean);
    return [query].filter(Boolean);
  }, [query]);

  if (!terms.length) return <>{text}</>;

  const regex = new RegExp(`(${terms.map((term) => escapeRegex(term)).join('|')})`, caseSensitive ? 'g' : 'gi');
  const parts = String(text).split(regex);

  return (
    <>
      {parts.map((part, index) => {
        const matched = terms.some((term) =>
          caseSensitive ? term === part : term.toLowerCase() === part.toLowerCase()
        );

        if (!matched) return <Fragment key={`${part}-${index}`}>{part}</Fragment>;

        return (
          <Box
            key={`${part}-${index}`}
            component="mark"
            sx={{
              px: 0.25,
              borderRadius: 0.75,
              bgcolor: 'warning.light',
              color: 'warning.contrastText',
              ...highlightSx,
            }}
          >
            {part}
          </Box>
        );
      })}
    </>
  );
}
