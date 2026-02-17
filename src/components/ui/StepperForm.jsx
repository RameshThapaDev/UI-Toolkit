import { useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Card, CardContent, Grid2, Stack, Step, StepLabel, Stepper, Typography } from '@mui/material';
import { FormProvider, useForm } from 'react-hook-form';
import { RHFTextField, RHFSelect } from '../form';
import { useSnackbar } from './SnackbarProvider';

const schema = z.object({
  company: z.string().min(2, 'Company name is required'),
  website: z.string().url('Enter a valid URL'),
  contactName: z.string().min(2, 'Contact name is required'),
  contactEmail: z.string().email('Enter a valid email'),
  plan: z.string().min(1, 'Select a plan'),
});

const steps = ['Company', 'Contact', 'Plan'];

export function StepperForm() {
  const [activeStep, setActiveStep] = useState(0);
  const { showSnackbar } = useSnackbar();

  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: {
      company: '',
      website: '',
      contactName: '',
      contactEmail: '',
      plan: '',
    },
  });

  const stepFields = [
    ['company', 'website'],
    ['contactName', 'contactEmail'],
    ['plan'],
  ];

  const next = async () => {
    const valid = await methods.trigger(stepFields[activeStep]);
    if (valid) setActiveStep((s) => s + 1);
  };

  const back = () => setActiveStep((s) => s - 1);

  const submit = methods.handleSubmit((values) => {
    console.log('Stepper payload:', values);
    showSnackbar('Stepper form submitted');
  });

  return (
    <FormProvider {...methods}>
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Multi-step Form
          </Typography>
          <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <Grid2 container spacing={2}>
            {activeStep === 0 && (
              <>
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <RHFTextField name="company" label="Company" />
                </Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <RHFTextField name="website" label="Website" />
                </Grid2>
              </>
            )}

            {activeStep === 1 && (
              <>
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <RHFTextField name="contactName" label="Contact Name" />
                </Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <RHFTextField name="contactEmail" label="Contact Email" />
                </Grid2>
              </>
            )}

            {activeStep === 2 && (
              <Grid2 size={{ xs: 12, md: 6 }}>
                <RHFSelect
                  name="plan"
                  label="Plan"
                  options={[
                    { value: 'starter', label: 'Starter' },
                    { value: 'growth', label: 'Growth' },
                    { value: 'enterprise', label: 'Enterprise' },
                  ]}
                />
              </Grid2>
            )}
          </Grid2>

          <Stack direction="row" spacing={1} sx={{ mt: 3 }}>
            <Button disabled={activeStep === 0} onClick={back}>
              Back
            </Button>
            {activeStep < steps.length - 1 ? (
              <Button variant="contained" onClick={next}>
                Next
              </Button>
            ) : (
              <Button variant="contained" onClick={submit} disabled={!methods.formState.isValid}>
                Submit
              </Button>
            )}
          </Stack>
        </CardContent>
      </Card>
    </FormProvider>
  );
}
