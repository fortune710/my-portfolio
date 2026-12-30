'use client';

import { useState } from 'react';

const DIRECT_LIMIT = 4 * 1024 * 1024;

type Props = {
  label: string;
  accept: string;
  folder: string;
  /** Hidden input name that receives the resulting public URL. */
  urlFieldName: string;
  defaultUrl?: string;
};

/**
 * Uploads small files through the admin API; large files (videos) use a
 * presigned R2 PUT so they never hit the hosting platform body size limit.
 */
export function MediaUploadField({
  label,
  accept,
  folder,
  urlFieldName,
  defaultUrl = '',
}: Props) {
  const [url, setUrl] = useState(defaultUrl);
  const [status, setStatus] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onFileChange(file: File | null) {
    if (!file) return;
    setPending(true);
    setStatus(null);
    try {
      if (file.size > DIRECT_LIMIT || file.type.startsWith('video/')) {
        const prep = await fetch('/api/admin/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: file.name,
            contentType: file.type || 'application/octet-stream',
            size: file.size,
            folder,
          }),
        });
        const data = (await prep.json()) as {
          error?: string;
          uploadUrl?: string;
          publicUrl?: string;
          headers?: Record<string, string>;
        };
        if (!prep.ok || !data.uploadUrl || !data.publicUrl) {
          throw new Error(data.error || 'Could not create upload URL');
        }
        const put = await fetch(data.uploadUrl, {
          method: 'PUT',
          headers: data.headers || { 'Content-Type': file.type },
          body: file,
        });
        if (!put.ok) throw new Error('Direct upload to storage failed');
        setUrl(data.publicUrl);
        setStatus('Uploaded via signed URL');
      } else {
        const body = new FormData();
        body.set('file', file);
        body.set('folder', folder);
        const res = await fetch('/api/admin/upload', { method: 'POST', body });
        const data = (await res.json()) as { error?: string; url?: string };
        if (!res.ok || !data.url) throw new Error(data.error || 'Upload failed');
        setUrl(data.url);
        setStatus('Uploaded');
      }
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="admin-field">
      <label>{label}</label>
      <input
        type="file"
        accept={accept}
        disabled={pending}
        onChange={(e) => onFileChange(e.target.files?.[0] || null)}
      />
      <input
        name={urlFieldName}
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Or paste a media URL"
      />
      {status ? (
        <p className="admin-hint">{pending ? 'Uploading…' : status}</p>
      ) : null}
      {url ? (
        <p className="admin-hint" style={{ wordBreak: 'break-all' }}>
          Current: {url}
          {url.match(/\.(mp4|webm|mov)(\?|$)/i) ? null : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={url}
              alt=""
              style={{
                display: 'block',
                marginTop: '0.5rem',
                height: '4rem',
                width: 'auto',
                borderRadius: '8px',
                border: '1px solid var(--line)',
              }}
            />
          )}
        </p>
      ) : null}
      {pending ? (
        <button type="button" className="btn btn-sm" disabled>
          Uploading…
        </button>
      ) : null}
    </div>
  );
}
