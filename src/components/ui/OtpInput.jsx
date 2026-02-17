import { useRef } from 'react';
import { Stack, TextField } from '@mui/material';

export function OtpInput({
  length = 6,
  value = '',
  onChange,
  autoFocus = true,
}) {
  const refs = useRef([]);
  const chars = String(value).padEnd(length, ' ').slice(0, length).split('');

  const setAt = (index, char) => {
    const next = chars.map((item, i) => (i === index ? char : item === ' ' ? '' : item)).join('');
    onChange?.(next.trimEnd());
  };

  const handleChange = (index, input) => {
    const char = input.replace(/\D/g, '').slice(-1);
    setAt(index, char);

    if (char && index < length - 1) {
      refs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (event, index) => {
    if (event.key === 'Backspace' && !chars[index]?.trim() && index > 0) {
      refs.current[index - 1]?.focus();
    }

    if (event.key === 'ArrowLeft' && index > 0) refs.current[index - 1]?.focus();
    if (event.key === 'ArrowRight' && index < length - 1) refs.current[index + 1]?.focus();
  };

  const handlePaste = (event) => {
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!pasted) return;
    event.preventDefault();
    onChange?.(pasted);

    const target = Math.min(pasted.length - 1, length - 1);
    refs.current[target]?.focus();
  };

  return (
    <Stack direction="row" spacing={1} onPaste={handlePaste}>
      {Array.from({ length }).map((_, index) => (
        <TextField
          key={index}
          inputRef={(node) => {
            refs.current[index] = node;
          }}
          value={chars[index] === ' ' ? '' : chars[index]}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(event, index)}
          inputProps={{
            inputMode: 'numeric',
            maxLength: 1,
            'aria-label': `OTP digit ${index + 1}`,
            style: { textAlign: 'center', fontSize: 20, fontWeight: 700 },
          }}
          size="small"
          autoFocus={autoFocus && index === 0}
          sx={{ width: { xs: 42, sm: 48 } }}
        />
      ))}
    </Stack>
  );
}
