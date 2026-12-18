import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://layingstone.in';
  return [
    { url: base, lastModified: new Date(), priority: 1.0 },
    { url: `${base}/sport-infra`, lastModified: new Date(), priority: 0.9 },
    { url: `${base}/sport-infra/badminton`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/sport-infra/football`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/sport-infra/tennis`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/sport-infra/pickleball`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/sport-infra/basketball`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/sport-infra/squash`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/sport-infra/athletic-track`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/sport-infra/cricket`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/sport-infra/padel`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/sport-infra/skating-rink`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/sport-infra/multipurpose-court`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/portfolio`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/contact`, lastModified: new Date(), priority: 0.8 },
  ];
}