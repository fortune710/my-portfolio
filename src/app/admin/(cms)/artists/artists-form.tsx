'use client';

import { useId, useState } from 'react';

import { saveArtists } from '@/app/actions/save-site-sections';
import { useToast } from '@/components/ui/use-toast';
import type { ArtistItem } from '@/lib/content/types';

import { MediaUploadField } from '../media-upload';

type DraftArtist = ArtistItem & { rowKey: string };

function withKeys(artists: ArtistItem[], prefix: string): DraftArtist[] {
  return artists.map((artist, i) => ({
    ...artist,
    rowKey: artist.id || `${prefix}-${i}`,
  }));
}

export function ArtistsForm({
  artists: initial,
  canWrite,
}: {
  artists: ArtistItem[];
  canWrite: boolean;
}) {
  const { toast } = useToast();
  const uid = useId();
  const [artists, setArtists] = useState<DraftArtist[]>(
    initial.length
      ? withKeys(initial, uid)
      : [{ rowKey: `${uid}-0`, id: '', name: '', image: '', tilt: 0, sortOrder: 0 }],
  );

  async function onSubmit(formData: FormData) {
    try {
      await saveArtists(formData);
      toast({ title: 'Saved', description: 'Artists updated' });
    } catch (err) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Could not save artists',
        variant: 'destructive',
      });
    }
  }

  return (
    <form className="admin-form admin-form-wide" action={onSubmit}>
      <h1 className="admin-title">Artists</h1>
      <p className="admin-muted">
        Listening grid. Tilt stays editable here (unlike projects).
      </p>

      <div className="admin-row-list">
        {artists.map((artist, i) => (
          <div className="admin-row-card" key={artist.rowKey}>
            <input type="hidden" name="artistId" value={artist.id} />
            <div className="admin-grid-2">
              <div className="admin-field">
                <label htmlFor={`artist-name-${artist.rowKey}`}>Name</label>
                <input
                  id={`artist-name-${artist.rowKey}`}
                  name="artistName"
                  value={artist.name}
                  onChange={(e) => {
                    const next = [...artists];
                    next[i] = { ...next[i], name: e.target.value };
                    setArtists(next);
                  }}
                  required
                />
              </div>
              <div className="admin-field">
                <label htmlFor={`artist-sort-${artist.rowKey}`}>Sort order</label>
                <input
                  id={`artist-sort-${artist.rowKey}`}
                  name="artistSortOrder"
                  type="number"
                  value={artist.sortOrder}
                  onChange={(e) => {
                    const next = [...artists];
                    const n = Number(e.target.value);
                    next[i] = {
                      ...next[i],
                      sortOrder: Number.isFinite(n) ? n : 0,
                    };
                    setArtists(next);
                  }}
                />
              </div>
              <div className="admin-field">
                <label htmlFor={`artist-tilt-${artist.rowKey}`}>Tilt (degrees)</label>
                <input
                  id={`artist-tilt-${artist.rowKey}`}
                  name="artistTilt"
                  type="number"
                  step="0.1"
                  value={artist.tilt}
                  onChange={(e) => {
                    const next = [...artists];
                    const n = Number(e.target.value);
                    next[i] = { ...next[i], tilt: Number.isFinite(n) ? n : 0 };
                    setArtists(next);
                  }}
                />
              </div>
            </div>
            <MediaUploadField
              key={`img-${artist.rowKey}`}
              label="Image"
              accept="image/*"
              folder="artists"
              urlFieldName="artistImage"
              defaultUrl={artist.image}
            />
            <div className="admin-row-actions">
              <button
                type="button"
                className="btn btn-sm"
                disabled={artists.length <= 1}
                onClick={() =>
                  setArtists((prev) => prev.filter((row) => row.rowKey !== artist.rowKey))
                }
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-row-actions">
        <button
          type="button"
          className="btn btn-sm"
          onClick={() =>
            setArtists((prev) => [
              ...prev,
              {
                rowKey: `${uid}-${Date.now().toString(36)}`,
                id: '',
                name: '',
                image: '',
                tilt: 0,
                sortOrder: prev.length,
              },
            ])
          }
        >
          Add artist
        </button>
        <button type="submit" className="btn btn-primary" disabled={!canWrite}>
          Save artists
        </button>
      </div>
    </form>
  );
}
