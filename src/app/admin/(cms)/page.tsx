import { isMongoConfigured } from '@/lib/db/mongodb';

export default function AdminHome() {
  return (
    <div className="admin-form">
      <h1 className="admin-title">Projects</h1>
      <p className="admin-muted">
        Select a project from the sidebar to edit, or create a new one. Content is stored in
        MongoDB collections <code>portfolio_projects</code>, <code>portfolio_experience</code>,
        and <code>portfolio_site</code>. Media uploads go to Cloudflare R2.
      </p>
      {!isMongoConfigured() ? (
        <p className="admin-alert">
          <code>MONGO_URI</code> / <code>MONGODB_URI</code> is not set in this environment, so the
          public site will keep rendering the built-in static fallback.
        </p>
      ) : (
        <p className="admin-muted">
          If those collections are empty, the public site still serves static content until you
          run the seed script against a non-production database and deploy.
        </p>
      )}
    </div>
  );
}
