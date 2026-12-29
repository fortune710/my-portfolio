'use client';

import { useRef } from 'react';

import createProject from '@/app/actions/create-project';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';

import { MediaUploadField } from './media-upload';

export default function CreateProjectDialog({
  children,
}: {
  children: React.ReactNode;
}) {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const handleForm = async (formData: FormData) => {
    try {
      await createProject(formData);
      formRef.current?.reset();
      toast({
        title: 'Success',
        description: 'Created project successfully',
      });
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
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>New Project</AlertDialogTitle>
          <AlertDialogDescription>Create a new portfolio project in MongoDB.</AlertDialogDescription>
        </AlertDialogHeader>
        <form action={handleForm} ref={formRef}>
          <div className="max-h-[55dvh] px-1 overflow-y-scroll space-y-3">
            <div>
              <Label>Title</Label>
              <Input name="title" required />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea name="description" />
            </div>
            <div>
              <Label>Case Study</Label>
              <Textarea name="case_study" />
            </div>
            <div>
              <Label>Skills</Label>
              <Textarea name="skills" />
              <span className="text-xs text-zinc-500">Separate each skill with a comma</span>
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
            <div>
              <Label>Image alt text</Label>
              <Input name="imageAlt" />
            </div>
            <div>
              <Label>Link To Project</Label>
              <Input name="link" />
            </div>
            <div>
              <Label>Github URL</Label>
              <Input name="github" />
            </div>
            <div>
              <Label>Display number (e.g. № 003)</Label>
              <Input name="number" />
            </div>
            <div>
              <Label>Meta line (e.g. AI product · 2026)</Label>
              <Input name="meta" />
            </div>
            <div>
              <Label>Project Year</Label>
              <Input name="year" />
            </div>
            <div>
              <Label>Project Type</Label>
              <select
                name="type"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                defaultValue="Web App"
              >
                <option value="Web App">Web App</option>
                <option value="Mobile App">Mobile App</option>
                <option value="AI product">AI product</option>
                <option value="iOS app">iOS app</option>
              </select>
            </div>
            <div>
              <Label>Tilt (degrees)</Label>
              <Input name="tilt" type="number" step="0.1" defaultValue="0" />
            </div>
            <div>
              <Label>Sort order</Label>
              <Input name="sortOrder" type="number" defaultValue="0" />
            </div>
            <div className="flex items-center gap-2">
              <Input className="w-4 h-4" type="checkbox" name="featured" />
              <Label>Featured Project</Label>
            </div>
            <div className="flex items-center gap-2">
              <Input className="w-4 h-4" type="checkbox" name="in_development" />
              <Label>In Development</Label>
            </div>
          </div>
          <AlertDialogFooter className="mt-3">
            <AlertDialogCancel type="button">Cancel</AlertDialogCancel>
            <AlertDialogAction type="submit">Submit</AlertDialogAction>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}
