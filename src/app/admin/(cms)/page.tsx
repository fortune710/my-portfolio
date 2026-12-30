import { isMongoConfigured } from '@/lib/db/mongodb';

export default function AdminHome() {
  return (
    <div className="space-y-3 max-w-xl">
      <h1 className="text-2xl font-semibold">Projects</h1>
      <p className="text-zinc-600">
        Select a project from the sidebar to edit, or create a new one. Content is stored in
        MongoDB collections <code>portfolio_projects</code>, <code>portfolio_experience</code>,
        and <code>portfolio_site</code>. Media uploads go to Cloudflare R2.
      </p>
      {!isMongoConfigured() ? (
        <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-md p-3">
          <code>MONGO_URI</code> / <code>MONGODB_URI</code> is not set in this environment, so the public site will keep
          rendering the built-in static fallback.
        </p>
      ) : (
        <p className="text-sm text-zinc-500">
          If those collections are empty, the public site still serves static content until you
          run the seed script against a non-production database and deploy.
        </p>
      )}
    </div>
  );
}
