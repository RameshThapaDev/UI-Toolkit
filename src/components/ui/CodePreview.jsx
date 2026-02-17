import { useState } from 'react';
import { Box, Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

export function CodePreview({ title = 'Code', code = '', language = 'jsx', explanation }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  return (
    <Card variant="outlined" sx={{ bgcolor: '#0b1220', borderColor: '#1f2937' }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.25 }}>
          <Typography variant="subtitle2" sx={{ color: '#e2e8f0', fontWeight: 700 }}>
            {title}
          </Typography>
          <Stack direction="row" spacing={0.75}>
            <Chip
              label={language}
              size="small"
              sx={{ bgcolor: 'rgba(148,163,184,0.18)', color: '#cbd5e1', fontSize: 11 }}
            />
            <Button
              size="small"
              variant="outlined"
              onClick={handleCopy}
              startIcon={<ContentCopyIcon sx={{ fontSize: 14 }} />}
              sx={{
                minWidth: 76,
                color: '#cbd5e1',
                borderColor: 'rgba(148,163,184,0.35)',
                '&:hover': { borderColor: 'rgba(148,163,184,0.55)' },
              }}
            >
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </Stack>
        </Stack>
        {explanation && (
          <Typography variant="body2" sx={{ color: '#94a3b8', mb: 1.25 }}>
            {explanation}
          </Typography>
        )}
        <Box
          component="pre"
          sx={{
            m: 0,
            p: 1.5,
            overflowX: 'auto',
            borderRadius: 1.5,
            bgcolor: 'rgba(2,6,23,0.65)',
            color: '#cbd5e1',
            fontSize: 12,
            lineHeight: 1.55,
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
          }}
        >
          {code}
        </Box>
      </CardContent>
    </Card>
  );
}
