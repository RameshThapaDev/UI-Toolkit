import { Card, CardContent, Divider, Tab, Tabs } from '@mui/material';
import { useState } from 'react';

export function TabbedCard({ tabs = [], defaultValue = 0 }) {
  const [value, setValue] = useState(defaultValue);

  return (
    <Card>
      <Tabs
        value={value}
        onChange={(_, next) => setValue(next)}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="Tabbed card"
        sx={{ px: 1 }}
      >
        {tabs.map((tab, index) => (
          <Tab key={tab.label} value={index} label={tab.label} id={`tab-${index}`} aria-controls={`panel-${index}`} />
        ))}
      </Tabs>
      <Divider />
      <CardContent>
        {tabs.map((tab, index) => (
          <div
            key={tab.label}
            role="tabpanel"
            hidden={value !== index}
            id={`panel-${index}`}
            aria-labelledby={`tab-${index}`}
          >
            {value === index && tab.content}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
