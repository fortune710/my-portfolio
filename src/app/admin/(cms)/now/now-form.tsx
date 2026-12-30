'use client';

import { useState } from 'react';

import { saveNow } from '@/app/actions/save-site-sections';
import { useToast } from '@/components/ui/use-toast';
import type { NowFeature } from '@/lib/content/types';

import { MediaUploadField } from '../media-upload';

export function NowForm({ now, canWrite }: { now: NowFeature; canWrite: boolean }) {
  const { toast } = useToast();
  const [paragraphs, setParagraphs] = useState(
    now.paragraphs.length ? now.paragraphs : [''],
  );

  async function onSubmit(formData: FormData) {
    try {
      await saveNow(formData);
      toast({ title: 'Saved', description: 'Now section updated' });
    } catch (err) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Could not save Now',
        variant: 'destructive',
      });
    }
  }

  return (
    <form className="admin-form admin-form-wide" action={onSubmit}>
      <h1 className="admin-title">Now</h1>
      <p className="admin-muted">Featured product block under the hero.</p>

      <div className="admin-grid-2">
        <div className="admin-field">
          <label htmlFor="eyebrow">Eyebrow</label>
          <input id="eyebrow" name="eyebrow" defaultValue={now.eyebrow} />
        </div>
        <div className="admin-field">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" defaultValue={now.title} />
        </div>
      </div>

      <div className="admin-field">
        <label htmlFor="headline">Headline</label>
        <input id="headline" name="headline" defaultValue={now.headline} />
      </div>

      <MediaUploadField
        label="Cover image"
        accept="image/*"
        folder="now-images"
        urlFieldName="imageUrl"
        defaultUrl={now.image}
      />
      <div className="admin-field">
        <label htmlFor="imageAlt">Image alt</label>
        <input id="imageAlt" name="imageAlt" defaultValue={now.imageAlt} />
      </div>
      <div className="admin-field">
        <label htmlFor="imageCaption">Image caption</label>
        <input id="imageCaption" name="imageCaption" defaultValue={now.imageCaption} />
      </div>
      <MediaUploadField
        label="Demo video (optional)"
        accept="video/mp4,video/webm,video/quicktime"
        folder="videos"
        urlFieldName="videoUrl"
        defaultUrl={now.videoUrl || ''}
      />

      <p className="admin-section-label">Paragraphs</p>
      <div className="admin-row-list">
        {paragraphs.map((p, i) => (
          <div className="admin-field" key={`p-${i}`}>
            <label htmlFor={`paragraph-${i}`}>Paragraph {i + 1}</label>
            <textarea
              id={`paragraph-${i}`}
              name="paragraphs"
              defaultValue={p}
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

      <div className="admin-field">
        <label htmlFor="chips">Chips</label>
        <input id="chips" name="chips" defaultValue={now.chips.join(', ')} />
        <span className="admin-hint">Comma-separated.</span>
      </div>

      <p className="admin-section-label">CTA</p>
      <div className="admin-grid-2">
        <div className="admin-field">
          <label htmlFor="ctaLabel">Label</label>
          <input id="ctaLabel" name="ctaLabel" defaultValue={now.cta.label} />
        </div>
        <div className="admin-field">
          <label htmlFor="ctaHref">Href</label>
          <input id="ctaHref" name="ctaHref" defaultValue={now.cta.href} />
        </div>
      </div>

      <button type="submit" className="btn btn-primary" disabled={!canWrite}>
        Save Now
      </button>
    </form>
  );
}
