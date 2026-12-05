import Link from 'next/link';
import { getPlatformStatus, platformRegistry, type PlatformStatus } from '@/data/platforms';

export function PlatformStatusBadge({ status }: { status: PlatformStatus }) {
  return <span className={`rf-platform-status rf-status-${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span>;
}

export function PlatformGrid() {
  return (
    <section className="rf-section rf-section-tint" id="platforms" aria-labelledby="platforms-heading">
      <div className="rf-container">
        <div className="rf-section-heading">
          <span className="rf-eyebrow">Supported Platforms</span>
          <h2 id="platforms-heading">Available platforms and upcoming guides.</h2>
          <p>Facebook, YouTube, and TikTok are available now. Instagram, X, Pinterest, and Reddit are Coming Soon.</p>
        </div>
        <div className="rf-platform-grid">
          {platformRegistry.map(({ id, name, Icon }) => {
            const status = getPlatformStatus(id);
            return (
              <Link className="rf-platform-card" href={`/platform/${id}`} key={id} data-testid={`link-platform-${id}`}>
                <span className="rf-platform-card-icon" aria-hidden="true"><Icon size={21} /></span>
                <span className="rf-platform-card-title">{name}</span>
                <PlatformStatusBadge status={status} />
                <span className="rf-platform-card-note">{status === 'Available' ? 'Public videos · Guide' : 'Coming Soon · Guide'}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function DetectedPlatform({ name, Icon, status }: {
  name: string;
  Icon: typeof platformRegistry[number]['Icon'];
  status: PlatformStatus;
}) {
  return (
    <div className="rf-detected-platform" role="status" aria-live="polite">
      <span className="rf-platform-card-icon" aria-hidden="true"><Icon size={17} /></span>
      <span><strong>{name} link detected</strong><small>Ready to fetch available download options.</small></span>
      <PlatformStatusBadge status={status} />
    </div>
  );
}
