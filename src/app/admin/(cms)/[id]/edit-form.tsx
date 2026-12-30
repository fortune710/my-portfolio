'use client';

import { useRef } from 'react';

import editProject from '@/app/actions/edit-project';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import type { ProjectItem } from '@/lib/content/types';

import { MediaUploadField } from '../media-upload';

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
    <form className="px-1 space-y-3 max-w-xl" action={handleForm} ref={formRef}>
      <h1 className="text-2xl font-semibold">{project.title}</h1>
      <div>
        <Label>Title</Label>
        <Input defaultValue={project.title} name="title" />
      </div>
      <div>
        <Label>Description</Label>
        <Textarea defaultValue={project.description} name="description" />
      </div>
      <div>
        <Label>Case Study</Label>
        <Textarea defaultValue={project.case_study || ''} name="case_study" />
      </div>
      <div>
        <Label>Skills</Label>
        <Textarea name="skills" defaultValue={project.skills?.join(',') || ''} />
        <span className="text-xs text-zinc-500">Separate each skill with a comma</span>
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
      <div>
        <Label>Image alt text</Label>
        <Input defaultValue={project.imageAlt} name="imageAlt" />
      </div>
      <div>
        <Label>Link To Project</Label>
        <Input defaultValue={project.link} name="link" />
      </div>
      <div>
        <Label>Github URL</Label>
        <Input defaultValue={project.github || ''} name="github" />
      </div>
      <div>
        <Label>Display number</Label>
        <Input defaultValue={project.number} name="number" />
      </div>
      <div>
        <Label>Meta line</Label>
        <Input defaultValue={project.meta} name="meta" />
      </div>
      <div>
        <Label>Project Year</Label>
        <Input defaultValue={project.year} name="year" />
      </div>
      <div>
        <Label>Project Type</Label>
        <select
          name="type"
          defaultValue={project.type}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="Web App">Web App</option>
          <option value="Mobile App">Mobile App</option>
          <option value="AI product">AI product</option>
          <option value="iOS app">iOS app</option>
        </select>
      </div>
      <div>
        <Label>Tilt (degrees)</Label>
        <Input name="tilt" type="number" step="0.1" defaultValue={project.tilt} />
      </div>
      <div>
        <Label>Sort order</Label>
        <Input name="sortOrder" type="number" defaultValue={project.sortOrder} />
      </div>
      <div className="flex items-center gap-2">
        <Input
          defaultChecked={!!project.featured}
          className="w-4 h-4"
          type="checkbox"
          name="featured"
        />
        <Label>Featured Project</Label>
      </div>
      <div className="flex items-center gap-2">
        <Input
          defaultChecked={!!project.in_development}
          className="w-4 h-4"
          type="checkbox"
          name="in_development"
        />
        <Label>In Development</Label>
      </div>
      <Button type="submit">Save changes</Button>
    </form>
  );
};
