'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import {
  createExperience,
  removeExperience,
  updateExperience,
} from '@/app/actions/experience';
import { useToast } from '@/components/ui/use-toast';
import type { ExperienceItem } from '@/lib/content/types';

function ExperienceFields({
  item,
  prefix,
}: {
  item?: Partial<ExperienceItem>;
  prefix: string;
}) {
  return (
    <>
      <div className="admin-grid-2">
        <div className="admin-field">
          <label htmlFor={`${prefix}-when`}>When</label>
          <input
            id={`${prefix}-when`}
            name="when"
            defaultValue={item?.when || ''}
            placeholder="2024 — Now"
          />
        </div>
        <div className="admin-field">
          <label htmlFor={`${prefix}-sort`}>Sort order</label>
          <input
            id={`${prefix}-sort`}
            name="sortOrder"
            type="number"
            defaultValue={item?.sortOrder ?? 0}
          />
        </div>
        <div className="admin-field">
          <label htmlFor={`${prefix}-role`}>Role</label>
          <input id={`${prefix}-role`} name="role" defaultValue={item?.role || ''} required />
        </div>
        <div className="admin-field">
          <label htmlFor={`${prefix}-company`}>Company</label>
          <input
            id={`${prefix}-company`}
            name="company"
            defaultValue={item?.company || ''}
            required
          />
        </div>
      </div>
      <div className="admin-field">
        <label htmlFor={`${prefix}-url`}>Company URL</label>
        <input
          id={`${prefix}-url`}
          name="companyUrl"
          defaultValue={item?.companyUrl || ''}
        />
      </div>
      <div className="admin-field">
        <label htmlFor={`${prefix}-desc`}>Description</label>
        <textarea
          id={`${prefix}-desc`}
          name="description"
          defaultValue={item?.description || ''}
          rows={3}
        />
      </div>
    </>
  );
}

export function ExperienceManager({
  items,
  canWrite,
}: {
  items: ExperienceItem[];
  canWrite: boolean;
}) {
  const { toast } = useToast();
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);

  async function onCreate(formData: FormData) {
    try {
      await createExperience(formData);
      toast({ title: 'Created', description: 'Experience entry added' });
      router.refresh();
    } catch (err) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Could not create',
        variant: 'destructive',
      });
    }
  }

  async function onUpdate(formData: FormData, id: string) {
    try {
      await updateExperience(formData, id);
      toast({ title: 'Saved', description: 'Experience entry updated' });
      setEditingId(null);
      router.refresh();
    } catch (err) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Could not update',
        variant: 'destructive',
      });
    }
  }

  async function onDelete(id: string) {
    try {
      await removeExperience(id);
      toast({ title: 'Deleted', description: 'Experience entry removed' });
      router.refresh();
    } catch (err) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Could not delete',
        variant: 'destructive',
      });
    }
  }

  const sorted = [...items].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="admin-form admin-form-wide">
      <h1 className="admin-title">Experience</h1>
      <p className="admin-muted">Ordered roles shown in the Trace / work section.</p>

      <p className="admin-section-label">Add</p>
      <form className="admin-row-card" action={onCreate}>
        <ExperienceFields prefix="new" />
        <button type="submit" className="btn btn-primary" disabled={!canWrite}>
          Add experience
        </button>
      </form>

      <p className="admin-section-label">Entries</p>
      <div className="admin-row-list">
        {sorted.map((item) => (
          <div className="admin-row-card" key={item.id}>
            {editingId === item.id ? (
              <form action={(fd) => onUpdate(fd, item.id)}>
                <ExperienceFields prefix={item.id} item={item} />
                <div className="admin-row-actions">
                  <button type="submit" className="btn btn-primary" disabled={!canWrite}>
                    Save
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div>
                  <h2 className="admin-title" style={{ fontSize: '1.1rem' }}>
                    {item.role}
                  </h2>
                  <p className="admin-muted" style={{ margin: '0.25rem 0 0' }}>
                    {item.when} · {item.company}
                    {item.sortOrder !== undefined ? (
                      <span className="admin-badge">#{item.sortOrder}</span>
                    ) : null}
                  </p>
                  {item.description ? (
                    <p className="admin-muted" style={{ marginTop: '0.5rem' }}>
                      {item.description}
                    </p>
                  ) : null}
                </div>
                <div className="admin-row-actions">
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setEditingId(item.id)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    disabled={!canWrite}
                    onClick={() => onDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
        {sorted.length === 0 ? (
          <p className="admin-muted">No experience entries yet.</p>
        ) : null}
      </div>
    </div>
  );
}
