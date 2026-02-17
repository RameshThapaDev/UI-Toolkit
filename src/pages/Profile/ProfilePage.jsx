import { useMemo, useState } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';
import { Avatar, Button, Card, CardContent, Grid2, Stack, Typography } from '@mui/material';
import { RHFSelect, RHFTextField } from '../../components/form';
import { FileUploadField, FormErrorSummaryAlert, Section } from '../../components/ui';
import { useAuth } from '../../auth';
import { useToast } from '../../hooks';
import { roles } from '../../data/mockData';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(6, 'Phone is required'),
  role: z.string().min(1, 'Role is required'),
});

export function ProfilePage() {
  const toast = useToast();
  const { user, updateProfile } = useAuth();
  const [avatarFiles, setAvatarFiles] = useState([]);

  const defaultValues = useMemo(() => ({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    role: user?.role || 'viewer',
  }), [user]);

  const methods = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
    values: defaultValues,
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    const next = {
      ...values,
      avatar: avatarFiles[0]?.name || user?.avatar || '',
    };

    await updateProfile(next);
    console.log('Profile payload:', next);
    toast({ title: 'Profile updated', status: 'success', position: 'top-right' });
  });

  return (
    <Stack spacing={2.5}>
      <Section title="Profile" subtitle="Manage your public profile information." />

      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Stack direction="row" spacing={1.25} alignItems="center">
              <Avatar sx={{ width: 46, height: 46 }}>{(user?.name || 'U').slice(0, 1)}</Avatar>
              <BoxText user={user} />
            </Stack>

            <FormProvider {...methods}>
              <Stack spacing={2}>
                <FormErrorSummaryAlert errors={methods.formState.errors} />
                <Grid2 container spacing={2}>
                  <Grid2 size={{ xs: 12, md: 6 }}><RHFTextField name="name" label="Name" /></Grid2>
                  <Grid2 size={{ xs: 12, md: 6 }}><RHFTextField name="email" label="Email" disabled /></Grid2>
                  <Grid2 size={{ xs: 12, md: 6 }}><RHFTextField name="phone" label="Phone" /></Grid2>
                  <Grid2 size={{ xs: 12, md: 6 }}><RHFSelect name="role" label="Role" options={roles} /></Grid2>
                  <Grid2 size={12}>
                    <FileUploadField
                      label="Avatar upload"
                      files={avatarFiles}
                      onFilesChange={setAvatarFiles}
                      multiple={false}
                    />
                  </Grid2>
                </Grid2>

                <Button variant="contained" onClick={onSubmit} disabled={!methods.formState.isValid || methods.formState.isSubmitting}>
                  Save changes
                </Button>
              </Stack>
            </FormProvider>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}

function BoxText({ user }) {
  return (
    <Stack spacing={0.2}>
      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{user?.name || 'User'}</Typography>
      <Typography variant="caption" color="text.secondary">{user?.email || '-'}</Typography>
    </Stack>
  );
}
