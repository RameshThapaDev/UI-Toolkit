import { useState } from 'react';
import dayjs from 'dayjs';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import {
  Button,
  Card,
  CardContent,
  Chip,
  Grid2,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  RHFAutocomplete,
  RHFCheckbox,
  RHFDatePicker,
  RHFPasswordField,
  RHFRadioGroup,
  RHFSelect,
  RHFSwitch,
  RHFTextField,
} from '../../components/form';
import { FileUploadField, FormDialog, FormErrorSummaryAlert, Section } from '../../components/ui';
import { useToast } from '../../hooks';
import { categories, roles, skills } from '../../data/mockData';

const userProfileSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(8, 'Phone is required'),
  role: z.string().min(1, 'Role is required'),
  skills: z.array(z.string()).min(1, 'Pick at least one skill'),
  newsletter: z.boolean(),
  status: z.boolean(),
  dob: z.any().refine((value) => value && dayjs(value).isValid(), 'Date of birth is required'),
});

const productSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  sku: z.string().min(2, 'SKU is required'),
  price: z.coerce.number().positive('Price must be greater than 0'),
  category: z.string().min(1, 'Category is required'),
  tags: z.array(z.string()).min(1, 'Add at least one tag'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  inStock: z.boolean(),
  images: z.array(z.any()).min(1, 'Upload at least one image'),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'At least 8 characters')
      .regex(/[A-Z]/, 'Add an uppercase letter')
      .regex(/[a-z]/, 'Add a lowercase letter')
      .regex(/\d/, 'Add a number')
      .regex(/[^A-Za-z0-9]/, 'Add a symbol'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

const inviteSchema = z.object({
  email: z.string().email('A valid email is required'),
  role: z.string().min(1, 'Role is required'),
  message: z.string().min(5, 'Message must be at least 5 characters'),
  sendCopy: z.boolean(),
});

function UserProfileForm() {
  const toast = useToast();
  const methods = useForm({
    resolver: zodResolver(userProfileSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      role: '',
      skills: [],
      newsletter: false,
      status: true,
      dob: null,
      contact: 'email',
    },
  });

  const onSubmit = methods.handleSubmit((values) => {
    const payload = { ...values, dob: dayjs(values.dob).format('YYYY-MM-DD') };
    console.log('User Profile payload:', payload);
    toast({ title: 'Profile saved', status: 'success', position: 'top-right' });
  });

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>User Profile Form</Typography>
        <FormProvider {...methods}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Stack spacing={2}>
              <FormErrorSummaryAlert errors={methods.formState.errors} />
              <Grid2 container spacing={2}>
                <Grid2 size={{ xs: 12, md: 6 }}><RHFTextField name="name" label="Name" /></Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}><RHFTextField name="email" label="Email" /></Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}><RHFTextField name="phone" label="Phone" /></Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}><RHFSelect name="role" label="Role" options={roles} /></Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}><RHFAutocomplete name="skills" label="Skills" multiple options={skills} /></Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}><RHFDatePicker name="dob" label="Date of Birth" /></Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <RHFRadioGroup
                    name="contact"
                    label="Preferred Contact"
                    options={[{ value: 'email', label: 'Email' }, { value: 'phone', label: 'Phone' }]}
                  />
                </Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}><RHFCheckbox name="newsletter" label="Subscribe to newsletter" /></Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}><RHFSwitch name="status" label="Active Status" /></Grid2>
              </Grid2>
              <Button variant="contained" disabled={!methods.formState.isValid || methods.formState.isSubmitting} onClick={onSubmit}>
                Save Profile
              </Button>
            </Stack>
          </LocalizationProvider>
        </FormProvider>
      </CardContent>
    </Card>
  );
}

function ProductForm() {
  const toast = useToast();
  const [tagInput, setTagInput] = useState('');
  const methods = useForm({
    resolver: zodResolver(productSchema),
    mode: 'onChange',
    defaultValues: {
      title: '', sku: '', price: '', category: '', tags: ['new'], description: '', inStock: true, images: [],
    },
  });

  const tags = methods.watch('tags');
  const images = methods.watch('images');

  const addTag = () => {
    if (!tagInput.trim()) return;
    methods.setValue('tags', Array.from(new Set([...tags, tagInput.trim()])), { shouldDirty: true, shouldTouch: true, shouldValidate: true });
    setTagInput('');
  };

  const onSubmit = methods.handleSubmit((values) => {
    const payload = { ...values, images: values.images.map((f) => f.name) };
    console.log('Create Product payload:', payload);
    toast({ title: 'Product created', status: 'success', position: 'top-right' });
  });

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>Create Product Form</Typography>
        <FormProvider {...methods}>
          <Stack spacing={2}>
            <FormErrorSummaryAlert errors={methods.formState.errors} />
            <Grid2 container spacing={2}>
              <Grid2 size={{ xs: 12, md: 6 }}><RHFTextField name="title" label="Title" /></Grid2>
              <Grid2 size={{ xs: 12, md: 6 }}><RHFTextField name="sku" label="SKU" /></Grid2>
              <Grid2 size={{ xs: 12, md: 6 }}><RHFTextField name="price" label="Price" type="number" /></Grid2>
              <Grid2 size={{ xs: 12, md: 6 }}><RHFSelect name="category" label="Category" options={categories} /></Grid2>
              <Grid2 size={12}><RHFTextField name="description" label="Description" multiline rows={3} /></Grid2>
              <Grid2 size={12}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 1 }}>
                  <TextField fullWidth label="Add tag" value={tagInput} onChange={(e) => setTagInput(e.target.value)} />
                  <Button variant="outlined" onClick={addTag}>Add</Button>
                </Stack>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {tags.map((tag) => <Chip key={tag} label={tag} onDelete={() => methods.setValue('tags', tags.filter((t) => t !== tag), { shouldDirty: true, shouldTouch: true, shouldValidate: true })} />)}
                </Stack>
              </Grid2>
              <Grid2 size={12}><RHFSwitch name="inStock" label="In stock" /></Grid2>
              <Grid2 size={12}>
                <FileUploadField
                  label="Product images"
                  files={images}
                  onFilesChange={(files) => methods.setValue('images', files, { shouldDirty: true, shouldTouch: true, shouldValidate: true })}
                />
              </Grid2>
            </Grid2>
            <Button variant="contained" disabled={!methods.formState.isValid || methods.formState.isSubmitting} onClick={onSubmit}>
              Create Product
            </Button>
          </Stack>
        </FormProvider>
      </CardContent>
    </Card>
  );
}

function ChangePasswordForm() {
  const toast = useToast();
  const methods = useForm({
    resolver: zodResolver(passwordSchema),
    mode: 'onChange',
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  });

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>Change Password</Typography>
        <FormProvider {...methods}>
          <Stack spacing={2}>
            <FormErrorSummaryAlert errors={methods.formState.errors} />
            <RHFTextField name="currentPassword" label="Current Password" type="password" />
            <RHFPasswordField name="newPassword" label="New Password" />
            <RHFTextField name="confirmPassword" label="Confirm Password" type="password" />
            <Button
              variant="contained"
              disabled={!methods.formState.isValid || methods.formState.isSubmitting}
              onClick={methods.handleSubmit((values) => {
                console.log('Change Password payload:', values);
                toast({ title: 'Password updated', status: 'success', position: 'top-right' });
                methods.reset();
              })}
            >
              Update Password
            </Button>
          </Stack>
        </FormProvider>
      </CardContent>
    </Card>
  );
}

export function FormsPage() {
  const toast = useToast();
  const [inviteOpen, setInviteOpen] = useState(false);

  return (
    <Stack spacing={2.5}>
      <Section
        title="Forms"
        subtitle="Real-world form patterns with React Hook Form + Zod validation."
        rightAction={<Button variant="contained" onClick={() => setInviteOpen(true)}>Invite User</Button>}
      />

      <UserProfileForm />
      <ProductForm />
      <ChangePasswordForm />

      <FormDialog
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite User"
        description="Send an invitation with role and message."
        schema={inviteSchema}
        defaultValues={{ email: '', role: '', message: '', sendCopy: false }}
        submitLabel="Send Invite"
        fields={[
          { name: 'email', label: 'Email', type: 'email' },
          { name: 'role', label: 'Role', type: 'select', options: roles },
          { name: 'message', label: 'Message', multiline: true, rows: 3 },
          { name: 'sendCopy', label: 'Send me a copy', type: 'checkbox' },
        ]}
        onSubmit={async (values) => {
          console.log('Invite User payload:', values);
          toast({ title: 'Invitation sent', status: 'success', position: 'top-right' });
        }}
      />
    </Stack>
  );
}
