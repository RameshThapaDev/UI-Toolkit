import { useState } from 'react';
import { Alert, Box, Button, Card, CardContent, Step, StepLabel, Stepper, Typography } from '@mui/material';

const steps = ['Cart', 'Shipping', 'Payment (Optional)', 'Review'];

export function CheckoutStepperDemo() {
  const [activeStep, setActiveStep] = useState(0);
  const [errorStep, setErrorStep] = useState(null);

  const next = () => {
    if (activeStep === 1) {
      setErrorStep(1);
      return;
    }

    setErrorStep(null);
    setActiveStep((prev) => prev + 1);
  };

  const back = () => {
    setErrorStep(null);
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const reset = () => {
    setErrorStep(null);
    setActiveStep(0);
  };

  const done = activeStep >= steps.length;

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Checkout Stepper
        </Typography>
        <Stepper activeStep={activeStep} sx={{ mb: 2 }}>
          {steps.map((label, index) => (
            <Step key={label} completed={activeStep > index && errorStep !== index}>
              <StepLabel error={errorStep === index} optional={index === 2 ? <Typography variant="caption">Optional</Typography> : null}>
                {label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>

        {errorStep === 1 && <Alert severity="error" sx={{ mb: 2 }}>Shipping details are missing. Fix this step before continuing.</Alert>}

        {done ? (
          <Box>
            <Typography sx={{ mb: 2 }}>Checkout flow complete.</Typography>
            <Button onClick={reset}>Reset</Button>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button onClick={back} disabled={activeStep === 0}>Back</Button>
            <Button variant="contained" onClick={next}>{activeStep === steps.length - 1 ? 'Finish' : 'Next'}</Button>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
