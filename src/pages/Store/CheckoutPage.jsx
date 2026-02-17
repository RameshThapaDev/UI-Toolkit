import { useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';
import { Alert, Button, Card, CardContent, Grid2, Step, StepLabel, Stepper, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { RHFPasswordField, RHFSelect, RHFTextField } from '../../components/form';
import { FormErrorSummaryAlert, Section } from '../../components/ui';
import { useStore } from '../../store';
import { useToast } from '../../hooks';

const schema = z.object({
  fullName: z.string().min(2, 'Full name required'),
  email: z.string().email('Valid email required'),
  address: z.string().min(6, 'Address required'),
  city: z.string().min(2, 'City required'),
  delivery: z.string().min(1, 'Select delivery option'),
  paymentMethod: z.string().min(1, 'Select payment method'),
  secureCode: z.string().min(8, 'Secure code must be at least 8 characters'),
});

const steps = ['Address', 'Delivery', 'Payment', 'Review'];

export function CheckoutPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const { cart, subtotal, createOrder } = useStore();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: {
      fullName: '', email: '', address: '', city: '', delivery: '', paymentMethod: '', secureCode: '',
    },
  });

  if (!cart.length) {
    return <Alert severity="info" variant="outlined">Your cart is empty. Add products before checkout.</Alert>;
  }

  const next = async () => {
    const triggerMap = [
      ['fullName', 'email', 'address', 'city'],
      ['delivery'],
      ['paymentMethod', 'secureCode'],
      [],
    ];

    const ok = await methods.trigger(triggerMap[step]);
    if (!ok) return;

    if (step < steps.length - 1) {
      setStep((prev) => prev + 1);
      return;
    }

    setSubmitting(true);
    const values = methods.getValues();
    const order = await createOrder(values);
    setSubmitting(false);
    toast({ title: 'Order placed', status: 'success' });
    navigate('/order/success', { replace: true, state: { orderId: order.id } });
  };

  return (
    <Stack spacing={2.5}>
      <Section title="Checkout" subtitle="Complete your order in 4 simple steps" />

      <Card>
        <CardContent>
          <Stepper activeStep={step} alternativeLabel>
            {steps.map((label) => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
          </Stepper>
        </CardContent>
      </Card>

      <Grid2 container spacing={2}>
        <Grid2 size={{ xs: 12, md: 8 }}>
          <Card>
            <CardContent>
              <FormProvider {...methods}>
                <Stack spacing={2}>
                  <FormErrorSummaryAlert errors={methods.formState.errors} />

                  {step === 0 ? (
                    <Grid2 container spacing={2}>
                      <Grid2 size={{ xs: 12, md: 6 }}><RHFTextField name="fullName" label="Full name" /></Grid2>
                      <Grid2 size={{ xs: 12, md: 6 }}><RHFTextField name="email" label="Email" /></Grid2>
                      <Grid2 size={12}><RHFTextField name="address" label="Address" /></Grid2>
                      <Grid2 size={{ xs: 12, md: 6 }}><RHFTextField name="city" label="City" /></Grid2>
                    </Grid2>
                  ) : null}

                  {step === 1 ? (
                    <RHFSelect
                      name="delivery"
                      label="Delivery"
                      options={[{ value: 'standard', label: 'Standard (3-5 days)' }, { value: 'express', label: 'Express (1-2 days)' }]}
                    />
                  ) : null}

                  {step === 2 ? (
                    <Stack spacing={2}>
                      <RHFSelect
                        name="paymentMethod"
                        label="Payment Method"
                        options={[{ value: 'card', label: 'Credit Card' }, { value: 'paypal', label: 'PayPal' }]}
                      />
                      <RHFPasswordField name="secureCode" label="Secure Account Password" />
                    </Stack>
                  ) : null}

                  {step === 3 ? (
                    <Stack spacing={1}>
                      {cart.map((item) => <Typography key={item.id}>{item.name} × {item.qty}</Typography>)}
                      <Typography color="text.secondary">Review your information and submit the order.</Typography>
                    </Stack>
                  ) : null}

                  <Stack direction="row" spacing={1}>
                    <Button variant="outlined" onClick={() => setStep((prev) => Math.max(0, prev - 1))} disabled={step === 0 || submitting}>Back</Button>
                    <Button onClick={next} disabled={submitting}>
                      {submitting ? 'Placing order...' : step === steps.length - 1 ? 'Place order' : 'Next'}
                    </Button>
                  </Stack>
                </Stack>
              </FormProvider>
            </CardContent>
          </Card>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Typography variant="h6">Order Summary</Typography>
              <Stack spacing={0.75} sx={{ mt: 1 }}>
                <Typography color="text.secondary">Items: {cart.length}</Typography>
                <Typography color="text.secondary">Subtotal: ${subtotal.toFixed(2)}</Typography>
                <Typography color="text.secondary">Shipping: $9.00</Typography>
                <Typography sx={{ fontWeight: 700 }}>Total: ${(subtotal + 9).toFixed(2)}</Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid2>
      </Grid2>
    </Stack>
  );
}
