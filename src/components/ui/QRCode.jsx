import { Box } from '@mui/material';

export function QRCode({
  value,
  size = 160,
  includeMargin = true,
  logoSrc,
  logoSize = 32,
  bgColor = '#ffffff',
  fgColor = '#111827',
}) {
  const encoded = encodeURIComponent(value || '');
  const margin = includeMargin ? 10 : 0;
  const src = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encoded}&margin=${margin}&bgcolor=${bgColor.replace('#', '')}&color=${fgColor.replace('#', '')}`;

  return (
    <Box sx={{ position: 'relative', width: size, height: size }}>
      <Box
        component="img"
        src={src}
        alt="QR code"
        sx={{
          width: size,
          height: size,
          borderRadius: 1,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      />
      {logoSrc ? (
        <Box
          component="img"
          src={logoSrc}
          alt="QR logo"
          sx={{
            width: logoSize,
            height: logoSize,
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            borderRadius: 1,
            bgcolor: '#fff',
            p: 0.5,
          }}
        />
      ) : null}
    </Box>
  );
}
