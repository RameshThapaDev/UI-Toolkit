import { Box, Tab, Tabs, Typography } from '@mui/material';
import { useState } from 'react';

export function TabsSection() {
  const [value, setValue] = useState(0);
  const items = ['Overview', 'Analytics', 'Settings'];

  return (
    <Box>
      <Tabs value={value} onChange={(_, next) => setValue(next)}>
        {items.map((item) => (
          <Tab key={item} label={item} />
        ))}
      </Tabs>
      <Typography sx={{ mt: 1.5 }} color="text.secondary">
        {items[value]} content
      </Typography>
    </Box>
  );
}
