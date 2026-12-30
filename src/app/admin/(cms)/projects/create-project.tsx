'use client';

import { useRouter } from 'next/navigation';
import { useRef } from 'react';

import createProject from '@/app/actions/create-project';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/components/ui/use-toast';

import { MediaUploadField } from '../media-upload';

export default function CreateProjectDialog({
  children,
}: {
  children: React.ReactNode;
}) {
  const { toast } = useToast();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

  const handleForm = async (formData: FormData) => {
    try {
      await createProject(formData);
      formRef.current?.reset();
      toast({
        title: 'Success',
        description: 'Created project successfully',
      });
      router.refresh();
    } catch (err) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Problem while creating project',
        variant: 'destructive',
      });
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent className="admin-panel">
        <AlertDialogHeader>
          <AlertDialogTitle>New Project</AlertDialogTitle>
          <AlertDialogDescription className="admin-muted">
            Create a new portfolio project in MongoDB.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <form action={handleForm} ref={formRef}>
          <div className="admin-form max-h-[55dvh] overflow-y-auto px-1">
            <div className="admin-field">
              <label htmlFor="create-title">Title</label>
              <input id="create-title" name="title" required />
            </div>
            <div className="admin-field">
              <label htmlFor="create-description">Description</label>
              <textarea id="create-description" name="description" />
            </div>
            <div className="admin-field">
              <label htmlFor="create-case-study">Case Study</label>
              <textarea id="create-case-study" name="case_study" />
            </div>
            <div className="admin-field">
              <label htmlFor="create-skills">Skills</label>
              <textarea id="create-skills" name="skills" />
              <span className="admin-hint">Separate each skill with a comma</span>
            </div>
            <MediaUploadField
              label="Cover image"
              accept="image/*"
              folder="project-images"
              urlFieldName="imageUrl"
            />
            <MediaUploadField
              label="Logo"
              accept="image/*"
              folder="logo-images"
              urlFieldName="logoUrl"
            />
            <MediaUploadField
              label="Demo video (optional)"
              accept="video/mp4,video/webm,video/quicktime"
              folder="videos"
              urlFieldName="videoUrl"
            />
            <div className="admin-field">
              <label htmlFor="create-image-alt">Image alt text</label>
              <input id="create-image-alt" name="imageAlt" />
            </div>
            <div className="admin-field">
              <label htmlFor="create-link">Link To Project</label>
              <input id="create-link" name="link" />
            </div>
            <div className="admin-field">
              <label htmlFor="create-github">Github URL</label>
              <input id="create-github" name="github" />
            </div>
            <div className="admin-field">
              <label htmlFor="create-number">Display number (e.g. № 003)</label>
              <input id="create-number" name="number" />
            </div>
            <div className="admin-field">
              <label htmlFor="create-meta">Meta line (e.g. AI product · 2026)</label>
              <input id="create-meta" name="meta" />
            </div>
            <div className="admin-field">
              <label htmlFor="create-year">Project Year</label>
              <input id="create-year" name="year" />
            </div>
            <div className="admin-field">
              <label htmlFor="create-type">Project Type</label>
              <select id="create-type" name="type" defaultValue="Web App">
                <option value="Web App">Web App</option>
                <option value="Mobile App">Mobile App</option>
                <option value="AI product">AI product</option>
                <option value="iOS app">iOS app</option>
              </select>
            </div>
            <div className="admin-field">
              <label htmlFor="create-sort">Sort order</label>
              <input id="create-sort" name="sortOrder" type="number" defaultValue="0" />
            </div>
            <div className="admin-check">
              <input id="create-featured" type="checkbox" name="featured" />
              <label htmlFor="create-featured">Featured Project</label>
            </div>
            <div className="admin-check">
              <input id="create-dev" type="checkbox" name="in_development" />
              <label htmlFor="create-dev">In Development</label>
            </div>
          </div>
          <AlertDialogFooter className="mt-3">
            <AlertDialogCancel type="button" className="btn">
              Cancel
            </AlertDialogCancel>
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}
