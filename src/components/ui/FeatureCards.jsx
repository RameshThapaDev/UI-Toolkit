import { Card, CardContent, Grid2, Typography } from '@mui/material';

export function FeatureCards({ items = [] }) {
  return (
    <Grid2 container spacing={2}>
      {items.map((item) => (
        <Grid2 key={item.title} size={{ xs: 12, sm: 6, md: 4 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {item.title}
              </Typography>
              <Typography color="text.secondary">{item.description}</Typography>
            </CardContent>
          </Card>
        </Grid2>
      ))}
    </Grid2>
  );
}
