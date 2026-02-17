import { useRef } from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';

export function FileUploadField({ label = 'Upload files', files = [], onFilesChange, multiple = true }) {
  const inputRef = useRef(null);

  const handleDrop = (event) => {
    event.preventDefault();
    const dropped = Array.from(event.dataTransfer.files || []);
    onFilesChange?.(multiple ? dropped : dropped.slice(0, 1));
  };

  const handleFileSelect = (event) => {
    const selected = Array.from(event.target.files || []);
    onFilesChange?.(multiple ? selected : selected.slice(0, 1));
  };

  return (
    <Box
      onDrop={handleDrop}
      onDragOver={(event) => event.preventDefault()}
      sx={{ p: 2, border: '1px dashed', borderColor: 'divider', borderRadius: 2 }}
    >
      <Stack spacing={1} alignItems="flex-start">
        <Typography fontWeight={600}>{label}</Typography>
        <Typography color="text.secondary" variant="body2">
          Drag & drop files here, or browse from disk.
        </Typography>
        <input
          ref={inputRef}
          type="file"
          hidden
          multiple={multiple}
          onChange={handleFileSelect}
        />
        <Button startIcon={<UploadFileIcon />} variant="outlined" onClick={() => inputRef.current?.click()}>
          Choose files
        </Button>
        {files.length > 0 && (
          <Typography variant="body2" color="text.secondary">
            {files.map((file) => file.name).join(', ')}
          </Typography>
        )}
      </Stack>
    </Box>
  );
}
