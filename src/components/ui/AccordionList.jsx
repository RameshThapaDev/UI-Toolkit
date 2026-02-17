import { Accordion, AccordionDetails, AccordionSummary, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export function AccordionList({ items = [] }) {
  return items.map((item) => (
    <Accordion key={item.title} disableGutters>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography fontWeight={600}>{item.title}</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Typography color="text.secondary">{item.content}</Typography>
      </AccordionDetails>
    </Accordion>
  ));
}
