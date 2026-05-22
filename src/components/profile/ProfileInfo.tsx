'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuthStore } from '@/store/auth-store';

interface ProfileForm {
  name: string;
  email: string;
  phone: string;
  dob: string;
}

const fallbackProfile: ProfileForm = {
  name: 'Meena R',
  email: 'meena@example.com',
  phone: '9444723344',
  dob: '',
};

export function ProfileInfo() {
  const user = useAuthStore((state) => state.user);
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState<ProfileForm>(fallbackProfile);
  const [errors, setErrors] = useState<Partial<Record<keyof ProfileForm, string>>>({});

  useEffect(() => {
    const saved = window.localStorage.getItem('etk-profile-info');
    if (saved) {
      setProfile(JSON.parse(saved) as ProfileForm);
      return;
    }
    if (user) {
      setProfile((current) => ({ ...current, name: user.name, email: user.email }));
    }
  }, [user]);

  function update(field: keyof ProfileForm, value: string) {
    setProfile((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function validate() {
    const nextErrors: Partial<Record<keyof ProfileForm, string>> = {};
    if (profile.name.trim().length < 2) nextErrors.name = 'Enter your name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) nextErrors.email = 'Enter a valid email';
    if (!/^[6-9]\d{9}$/.test(profile.phone)) nextErrors.phone = 'Enter a valid 10 digit mobile number';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function saveProfile() {
    if (!validate()) return;
    window.localStorage.setItem('etk-profile-info', JSON.stringify(profile));
    setEditing(false);
    toast.success('Profile updated');
  }

  return (
    <div className="profile-panel grid gap-4 md:grid-cols-2">
      <Input label="Name" name="name" value={profile.name} onChange={(event) => update('name', event.target.value)} disabled={!editing} error={errors.name} />
      <Input label="Email" name="email" value={profile.email} onChange={(event) => update('email', event.target.value)} disabled={!editing} error={errors.email} />
      <Input label="Phone" name="phone" value={profile.phone} onChange={(event) => update('phone', event.target.value)} disabled={!editing} error={errors.phone} />
      <Input label="DOB" name="dob" type="date" value={profile.dob} onChange={(event) => update('dob', event.target.value)} disabled={!editing} />
      {editing ? (
        <div className="flex flex-wrap gap-3 md:col-span-2">
          <Button type="button" onClick={saveProfile}>Save Profile</Button>
          <Button type="button" variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
        </div>
      ) : (
        <Button type="button" onClick={() => setEditing(true)}>Edit Profile</Button>
      )}
    </div>
  );
}
