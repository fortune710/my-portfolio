'use client';

import { useRef } from 'react';

import { saveHero } from '@/app/actions/save-site-sections';
import { useToast } from '@/components/ui/use-toast';
import type { HeroContent } from '@/lib/content/types';

export function HeroForm({
  telemetryNow,
  hero,
  canWrite,
}: {
  telemetryNow: string;
  hero: HeroContent;
  canWrite: boolean;
}) {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(formData: FormData) {
    try {
      await saveHero(formData);
      toast({ title: 'Saved', description: 'Hero section updated' });
    } catch (err) {
      toast({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Could not save hero',
        variant: 'destructive',
      });
    }
  }

  return (
    <form className="admin-form admin-form-wide" action={onSubmit} ref={formRef}>
      <h1 className="admin-title">Hero</h1>
      <p className="admin-muted">Status line, headline words, lede, CTAs, and job ticket.</p>

      <p className="admin-section-label">Telemetry</p>
      <div className="admin-field">
        <label htmlFor="telemetryNow">Telemetry now</label>
        <input id="telemetryNow" name="telemetryNow" defaultValue={telemetryNow} />
      </div>

      <p className="admin-section-label">Status</p>
      <div className="admin-grid-2">
        <div className="admin-field">
          <label htmlFor="status">Status</label>
          <input id="status" name="status" defaultValue={hero.status} required />
        </div>
        <div className="admin-field">
          <label htmlFor="statusSub">Status sub</label>
          <input id="statusSub" name="statusSub" defaultValue={hero.statusSub} />
        </div>
      </div>

      <div className="admin-field">
        <label htmlFor="kicker">Kicker</label>
        <input id="kicker" name="kicker" defaultValue={hero.kicker} />
        <span className="admin-hint">Use “ / ” to split accent segments on the public site.</span>
      </div>

      <div className="admin-field">
        <label htmlFor="titleWords">Title words</label>
        <textarea
          id="titleWords"
          name="titleWords"
          defaultValue={hero.titleWords.join('\n')}
          required
        />
        <span className="admin-hint">One word (or phrase) per line.</span>
      </div>

      <div className="admin-field">
        <label htmlFor="ledeHtml">Lede HTML</label>
        <textarea id="ledeHtml" name="ledeHtml" defaultValue={hero.ledeHtml} rows={6} />
      </div>

      <p className="admin-section-label">CTAs</p>
      <div className="admin-grid-2">
        <div className="admin-field">
          <label htmlFor="primaryCtaLabel">Primary label</label>
          <input
            id="primaryCtaLabel"
            name="primaryCtaLabel"
            defaultValue={hero.primaryCta.label}
          />
        </div>
        <div className="admin-field">
          <label htmlFor="primaryCtaHref">Primary href</label>
          <input
            id="primaryCtaHref"
            name="primaryCtaHref"
            defaultValue={hero.primaryCta.href}
          />
        </div>
        <div className="admin-field">
          <label htmlFor="secondaryCtaLabel">Secondary label</label>
          <input
            id="secondaryCtaLabel"
            name="secondaryCtaLabel"
            defaultValue={hero.secondaryCta.label}
          />
        </div>
        <div className="admin-field">
          <label htmlFor="secondaryCtaHref">Secondary href</label>
          <input
            id="secondaryCtaHref"
            name="secondaryCtaHref"
            defaultValue={hero.secondaryCta.href}
          />
        </div>
      </div>

      <p className="admin-section-label">Ticket</p>
      <div className="admin-grid-2">
        <div className="admin-field">
          <label htmlFor="ticketJobNumber">Job number</label>
          <input
            id="ticketJobNumber"
            name="ticketJobNumber"
            defaultValue={hero.ticket.jobNumber}
          />
        </div>
        <div className="admin-field">
          <label htmlFor="ticketCode">Code</label>
          <input id="ticketCode" name="ticketCode" defaultValue={hero.ticket.code} />
        </div>
        <div className="admin-field">
          <label htmlFor="ticketTitle">Title</label>
          <input id="ticketTitle" name="ticketTitle" defaultValue={hero.ticket.title} />
        </div>
        <div className="admin-field">
          <label htmlFor="ticketSubtitle">Subtitle</label>
          <input
            id="ticketSubtitle"
            name="ticketSubtitle"
            defaultValue={hero.ticket.subtitle}
          />
        </div>
        <div className="admin-field">
          <label htmlFor="ticketClient">Client</label>
          <input id="ticketClient" name="ticketClient" defaultValue={hero.ticket.client} />
        </div>
        <div className="admin-field">
          <label htmlFor="ticketStatus">Status</label>
          <input id="ticketStatus" name="ticketStatus" defaultValue={hero.ticket.status} />
        </div>
        <div className="admin-field">
          <label htmlFor="ticketWhere">Where</label>
          <input id="ticketWhere" name="ticketWhere" defaultValue={hero.ticket.where} />
        </div>
        <div className="admin-field">
          <label htmlFor="ticketYear">Year</label>
          <input id="ticketYear" name="ticketYear" defaultValue={hero.ticket.year} />
        </div>
      </div>
      <div className="admin-field">
        <label htmlFor="ticketStampHtml">Stamp HTML</label>
        <textarea
          id="ticketStampHtml"
          name="ticketStampHtml"
          defaultValue={hero.ticket.stampHtml}
          rows={3}
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={!canWrite}>
        Save hero
      </button>
    </form>
  );
}
