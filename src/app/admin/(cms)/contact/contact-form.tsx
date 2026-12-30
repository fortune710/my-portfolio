'use client';

import { useState } from 'react';

import { saveContact } from '@/app/actions/save-site-sections';
import { useToast } from '@/components/ui/use-toast';
import type { ContactContent } from '@/lib/content/types';

export function ContactForm({
  contact,
  canWrite,
}: {
  contact: ContactContent;
  canWrite: boolean;
}) {
  const { toast } = useToast();
  const [socials, setSocials] = useState(
    contact.socials.length ? contact.socials : [{ label: '', href: '' }],
  );

  async function onSubmit(formData: FormData) {
    try {
      await saveContact(formData);
      toast({ title: 'Saved', description: 'Contact section updated' });
    } catch (err) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Could not save Contact',
        variant: 'destructive',
      });
    }
  }

  return (
    <form className="admin-form admin-form-wide" action={onSubmit}>
      <h1 className="admin-title">Contact</h1>
      <p className="admin-muted">Closing section copy, email, and social links.</p>

      <div className="admin-grid-2">
        <div className="admin-field">
          <label htmlFor="eyebrow">Eyebrow</label>
          <input id="eyebrow" name="eyebrow" defaultValue={contact.eyebrow} />
        </div>
        <div className="admin-field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" defaultValue={contact.email} />
        </div>
      </div>

      <div className="admin-field">
        <label htmlFor="title">Title</label>
        <input id="title" name="title" defaultValue={contact.title} />
      </div>
      <div className="admin-field">
        <label htmlFor="lede">Lede</label>
        <textarea id="lede" name="lede" defaultValue={contact.lede} rows={3} />
      </div>

      <p className="admin-section-label">Socials</p>
      <div className="admin-row-list">
        {socials.map((row, i) => (
          <div className="admin-row-card" key={`social-${i}`}>
            <div className="admin-grid-2">
              <div className="admin-field">
                <label htmlFor={`social-label-${i}`}>Label</label>
                <input
                  id={`social-label-${i}`}
                  name="socialLabel"
                  defaultValue={row.label}
                  onChange={(e) => {
                    const next = [...socials];
                    next[i] = { ...next[i], label: e.target.value };
                    setSocials(next);
                  }}
                />
              </div>
              <div className="admin-field">
                <label htmlFor={`social-href-${i}`}>Href</label>
                <input
                  id={`social-href-${i}`}
                  name="socialHref"
                  defaultValue={row.href}
                  onChange={(e) => {
                    const next = [...socials];
                    next[i] = { ...next[i], href: e.target.value };
                    setSocials(next);
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="admin-row-actions">
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => setSocials((prev) => [...prev, { label: '', href: '' }])}
        >
          Add social
        </button>
        {socials.length > 1 ? (
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setSocials((prev) => prev.slice(0, -1))}
          >
            Remove last
          </button>
        ) : null}
      </div>

      <button type="submit" className="btn btn-primary" disabled={!canWrite}>
        Save Contact
      </button>
    </form>
  );
}
