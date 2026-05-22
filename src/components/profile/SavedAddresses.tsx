'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';

interface SavedAddress {
  id: string;
  label: string;
  city: string;
  pincode: string;
}

const defaultAddresses: SavedAddress[] = [{ id: 'home', label: 'Home', city: 'Madurai', pincode: '625001' }];

export function SavedAddresses() {
  const [addresses, setAddresses] = useState<SavedAddress[]>(defaultAddresses);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<SavedAddress>({ id: '', label: '', city: '', pincode: '' });

  useEffect(() => {
    const saved = window.localStorage.getItem('etk-saved-addresses');
    if (saved) setAddresses(JSON.parse(saved) as SavedAddress[]);
  }, []);

  function persist(next: SavedAddress[]) {
    setAddresses(next);
    window.localStorage.setItem('etk-saved-addresses', JSON.stringify(next));
  }

  function startEdit(address?: SavedAddress) {
    const next = address ?? { id: `address-${Date.now()}`, label: '', city: '', pincode: '' };
    setDraft(next);
    setEditingId(next.id);
  }

  function save() {
    if (!draft.label.trim() || !draft.city.trim() || !/^\d{6}$/.test(draft.pincode)) {
      toast.error('Enter label, city, and 6 digit pincode');
      return;
    }
    const exists = addresses.some((address) => address.id === draft.id);
    const next = exists ? addresses.map((address) => (address.id === draft.id ? draft : address)) : [...addresses, draft];
    persist(next);
    setEditingId(null);
    toast.success('Address saved');
  }

  function remove(id: string) {
    persist(addresses.filter((address) => address.id !== id));
    toast.success('Address deleted');
  }

  return (
    <div className="profile-panel grid gap-4 md:grid-cols-2">
      {addresses.map((address) => (
        <div key={address.id} className="rounded-lg border border-gold/25 bg-neutral-cream/70 p-5">
          {editingId === address.id ? (
            <div className="grid gap-3">
              <input className="h-10 rounded-md border border-gold/40 bg-neutral-cream px-3" value={draft.label} onChange={(event) => setDraft({ ...draft, label: event.target.value })} placeholder="Label" />
              <input className="h-10 rounded-md border border-gold/40 bg-neutral-cream px-3" value={draft.city} onChange={(event) => setDraft({ ...draft, city: event.target.value })} placeholder="City" />
              <input className="h-10 rounded-md border border-gold/40 bg-neutral-cream px-3" value={draft.pincode} onChange={(event) => setDraft({ ...draft, pincode: event.target.value })} placeholder="Pincode" />
              <div className="flex flex-wrap gap-2"><Button size="sm" onClick={save}>Save</Button><Button size="sm" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button></div>
            </div>
          ) : (
            <>
              <strong className="text-primary">{address.label}</strong>
              <p>{address.city}, {address.pincode}</p>
              <div className="mt-3 flex flex-wrap gap-2"><Button size="sm" variant="outline" onClick={() => startEdit(address)}>Edit</Button><Button size="sm" variant="danger" onClick={() => remove(address.id)}>Delete</Button></div>
            </>
          )}
        </div>
      ))}
      {editingId && !addresses.some((address) => address.id === editingId) ? (
        <div className="rounded-lg border border-gold/25 bg-neutral-cream/70 p-5">
          <div className="grid gap-3">
            <input className="h-10 rounded-md border border-gold/40 bg-neutral-cream px-3" value={draft.label} onChange={(event) => setDraft({ ...draft, label: event.target.value })} placeholder="Label" />
            <input className="h-10 rounded-md border border-gold/40 bg-neutral-cream px-3" value={draft.city} onChange={(event) => setDraft({ ...draft, city: event.target.value })} placeholder="City" />
            <input className="h-10 rounded-md border border-gold/40 bg-neutral-cream px-3" value={draft.pincode} onChange={(event) => setDraft({ ...draft, pincode: event.target.value })} placeholder="Pincode" />
            <div className="flex flex-wrap gap-2"><Button size="sm" onClick={save}>Save</Button><Button size="sm" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button></div>
          </div>
        </div>
      ) : null}
      <Button type="button" onClick={() => startEdit()}>Add New Address</Button>
    </div>
  );
}
