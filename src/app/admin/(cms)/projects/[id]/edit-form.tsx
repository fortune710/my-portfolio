'use client';

import Link from 'next/link';
import { useRef } from 'react';

import editProject from '@/app/actions/edit-project';
import { useToast } from '@/components/ui/use-toast';
import type { ProjectItem } from '@/lib/content/types';

import { MediaUploadField } from '../../media-upload';

export const EditPageForm = ({ project }: { project: ProjectItem }) => {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const handleForm = async (formData: FormData) => {
    try {
      await editProject(formData, project.id);
      toast({
        title: 'Success',
        description: 'Updated project successfully',
      });
    } catch (err) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Problem while updating project',
        variant: 'destructive',
      });
    }
  };

  return (
    <form className="admin-form" action={handleForm} ref={formRef}>
      <p className="admin-eyebrow">
        <Link href="/admin/projects">← Projects</Link>
      </p>
      <h1 className="admin-title">{project.title}</h1>
      <div className="admin-field">
        <label htmlFor="edit-title">Title</label>
        <input id="edit-title" defaultValue={project.title} name="title" />
      </div>
      <div className="admin-field">
        <label htmlFor="edit-description">Description</label>
        <textarea id="edit-description" defaultValue={project.description} name="description" />
      </div>
      <div className="admin-field">
        <label htmlFor="edit-case-study">Case Study</label>
        <textarea
          id="edit-case-study"
          defaultValue={project.case_study || ''}
          name="case_study"
        />
      </div>
      <div className="admin-field">
        <label htmlFor="edit-skills">Skills</label>
        <textarea
          id="edit-skills"
          name="skills"
          defaultValue={project.skills?.join(',') || ''}
        />
        <span className="admin-hint">Separate each skill with a comma</span>
      </div>
      <MediaUploadField
        label="Cover image"
        accept="image/*"
        folder="project-images"
        urlFieldName="imageUrl"
        defaultUrl={project.image}
      />
      <MediaUploadField
        label="Logo"
        accept="image/*"
        folder="logo-images"
        urlFieldName="logoUrl"
        defaultUrl={project.logo}
      />
      <MediaUploadField
        label="Demo video (optional)"
        accept="video/mp4,video/webm,video/quicktime"
        folder="videos"
        urlFieldName="videoUrl"
        defaultUrl={project.videoUrl || ''}
      />
      <div className="admin-field">
        <label htmlFor="edit-image-alt">Image alt text</label>
        <input id="edit-image-alt" defaultValue={project.imageAlt} name="imageAlt" />
      </div>
      <div className="admin-field">
        <label htmlFor="edit-link">Link To Project</label>
        <input id="edit-link" defaultValue={project.link} name="link" />
      </div>
      <div className="admin-field">
        <label htmlFor="edit-github">Github URL</label>
        <input id="edit-github" defaultValue={project.github || ''} name="github" />
      </div>
      <div className="admin-field">
        <label htmlFor="edit-number">Display number</label>
        <input id="edit-number" defaultValue={project.number} name="number" />
      </div>
      <div className="admin-field">
        <label htmlFor="edit-meta">Meta line</label>
        <input id="edit-meta" defaultValue={project.meta} name="meta" />
      </div>
      <div className="admin-field">
        <label htmlFor="edit-year">Project Year</label>
        <input id="edit-year" defaultValue={project.year} name="year" />
      </div>
      <div className="admin-field">
        <label htmlFor="edit-type">Project Type</label>
        <select id="edit-type" name="type" defaultValue={project.type}>
          <option value="Web App">Web App</option>
          <option value="Mobile App">Mobile App</option>
          <option value="AI product">AI product</option>
          <option value="iOS app">iOS app</option>
        </select>
      </div>
      <div className="admin-field">
        <label htmlFor="edit-sort">Sort order</label>
        <input
          id="edit-sort"
          name="sortOrder"
          type="number"
          defaultValue={project.sortOrder}
        />
      </div>
      <div className="admin-check">
        <input
          id="edit-featured"
          defaultChecked={!!project.featured}
          type="checkbox"
          name="featured"
        />
        <label htmlFor="edit-featured">Featured Project</label>
      </div>
      <div className="admin-check">
        <input
          id="edit-dev"
          defaultChecked={!!project.in_development}
          type="checkbox"
          name="in_development"
        />
        <label htmlFor="edit-dev">In Development</label>
      </div>
      <button type="submit" className="btn btn-primary">
        Save changes
      </button>
    </form>
  );
};
