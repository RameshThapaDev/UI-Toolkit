export function focusRing(color = 'primary.main') {
  return {
    outline: 'none',
    '&:focus-visible': {
      boxShadow: `0 0 0 3px rgba(29, 78, 216, 0.35)`,
      borderColor: color,
    },
  };
}
