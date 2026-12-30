'use client';

import { useState } from 'react';

import { saveAbout } from '@/app/actions/save-site-sections';
import { useToast } from '@/components/ui/use-toast';
import type { AboutContent } from '@/lib/content/types';

export function AboutForm({
  about,
  canWrite,
}: {
  about: AboutContent;
  canWrite: boolean;
}) {
  const { toast } = useToast();
  const [paragraphs, setParagraphs] = useState(
    about.paragraphsHtml.length ? about.paragraphsHtml : [''],
  );
  const [spec, setSpec] = useState(
    about.spec.length ? about.spec : [{ label: '', value: '' }],
  );

  async function onSubmit(formData: FormData) {
    try {
      await saveAbout(formData);
      toast({ title: 'Saved', description: 'About section updated' });
    } catch (err) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Could not save About',
        variant: 'destructive',
      });
    }
  }

  return (
    <form className="admin-form admin-form-wide" action={onSubmit}>
      <h1 className="admin-title">About</h1>
      <p className="admin-muted">Bio paragraphs and the spec table.</p>

      <div className="admin-grid-2">
        <div className="admin-field">
          <label htmlFor="eyebrow">Eyebrow</label>
          <input id="eyebrow" name="eyebrow" defaultValue={about.eyebrow} />
        </div>
        <div className="admin-field">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" defaultValue={about.title} />
        </div>
      </div>

      <p className="admin-section-label">Paragraphs (HTML)</p>
      <div className="admin-row-list">
        {paragraphs.map((p, i) => (
          <div className="admin-field" key={`about-p-${i}`}>
            <label htmlFor={`about-p-${i}`}>Paragraph {i + 1}</label>
            <textarea
              id={`about-p-${i}`}
              name="paragraphsHtml"
              defaultValue={p}
              rows={4}
              onChange={(e) => {
                const next = [...paragraphs];
                next[i] = e.target.value;
                setParagraphs(next);
              }}
            />
          </div>
        ))}
      </div>
      <div className="admin-row-actions">
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => setParagraphs((prev) => [...prev, ''])}
        >
          Add paragraph
        </button>
        {paragraphs.length > 1 ? (
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setParagraphs((prev) => prev.slice(0, -1))}
          >
            Remove last
          </button>
        ) : null}
      </div>

      <p className="admin-section-label">Spec</p>
      <div className="admin-row-list">
        {spec.map((row, i) => (
          <div className="admin-row-card" key={`spec-${i}`}>
            <div className="admin-grid-2">
              <div className="admin-field">
                <label htmlFor={`spec-label-${i}`}>Label</label>
                <input
                  id={`spec-label-${i}`}
                  name="specLabel"
                  defaultValue={row.label}
                  onChange={(e) => {
                    const next = [...spec];
                    next[i] = { ...next[i], label: e.target.value };
                    setSpec(next);
                  }}
                />
              </div>
              <div className="admin-field">
                <label htmlFor={`spec-value-${i}`}>Value</label>
                <input
                  id={`spec-value-${i}`}
                  name="specValue"
                  defaultValue={row.value}
                  onChange={(e) => {
                    const next = [...spec];
                    next[i] = { ...next[i], value: e.target.value };
                    setSpec(next);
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
          onClick={() => setSpec((prev) => [...prev, { label: '', value: '' }])}
        >
          Add row
        </button>
        {spec.length > 1 ? (
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setSpec((prev) => prev.slice(0, -1))}
          >
            Remove last
          </button>
        ) : null}
      </div>

      <button type="submit" className="btn btn-primary" disabled={!canWrite}>
        Save About
      </button>
    </form>
  );
}
