'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { MapPin } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import type { z } from 'zod';
import { addressSchema } from '@/lib/validators';

type AddressValues = z.infer<typeof addressSchema>;

const defaultValues: AddressValues = {
  name: '',
  phone: '',
  line1: '',
  line2: '',
  city: '',
  state: '',
  pincode: '',
};

function notifyAddressValid(valid: boolean) {
  window.dispatchEvent(new CustomEvent('checkout-address-valid', { detail: valid }));
}

export function AddressForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitSuccessful } } = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
    defaultValues,
  });

  useEffect(() => {
    const saved = window.localStorage.getItem('etk-checkout-address');
    if (saved) {
      const parsed = JSON.parse(saved) as AddressValues;
      reset(parsed);
      notifyAddressValid(true);
    }
  }, [reset]);

  function saveAddress(values: AddressValues) {
    window.localStorage.setItem('etk-checkout-address', JSON.stringify(values));
    notifyAddressValid(true);
    toast.success('Address saved');
  }

  return (
    <form className="checkout-address-form" onSubmit={handleSubmit(saveAddress)} noValidate>
      <label>
        <span>Full Name</span>
        <input placeholder="Enter your full name" {...register('name')} />
        {errors.name ? <small className="checkout-field-error">{errors.name.message ?? 'Name is required'}</small> : null}
      </label>
      <label>
        <span>Phone Number</span>
        <input placeholder="Enter your mobile number" {...register('phone')} />
        {errors.phone ? <small className="checkout-field-error">{errors.phone.message ?? 'Enter a valid mobile number'}</small> : null}
      </label>
      <label>
        <span>Address Line 1</span>
        <input placeholder="House no., Building, Street" {...register('line1')} />
        {errors.line1 ? <small className="checkout-field-error">{errors.line1.message ?? 'Address is required'}</small> : null}
      </label>
      <label>
        <span>Address Line 2 (Optional)</span>
        <input placeholder="Apartment, Landmark, Area" {...register('line2')} />
      </label>
      <label>
        <span>City</span>
        <input placeholder="Enter your city" {...register('city')} />
        {errors.city ? <small className="checkout-field-error">{errors.city.message ?? 'City is required'}</small> : null}
      </label>
      <label>
        <span>State</span>
        <select defaultValue="" {...register('state')}>
          <option value="" disabled>Select your state</option>
          <option>Tamil Nadu</option>
          <option>Kerala</option>
          <option>Karnataka</option>
          <option>Andhra Pradesh</option>
        </select>
        {errors.state ? <small className="checkout-field-error">{errors.state.message ?? 'State is required'}</small> : null}
      </label>
      <label>
        <span>Pincode</span>
        <input placeholder="Enter pincode" {...register('pincode')} />
        {errors.pincode ? <small className="checkout-field-error">{errors.pincode.message}</small> : null}
      </label>
      <button type="submit" className="checkout-save-address"><MapPin className="h-5 w-5" />{isSubmitSuccessful ? 'Address Saved' : 'Save Address'}</button>
    </form>
  );
}
