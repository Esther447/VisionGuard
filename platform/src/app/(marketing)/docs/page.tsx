import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  // Hidden from search until the company confirms this product exists as described.
  robots: { index: false, follow: true },
  title: 'Documentation',
  description:
    'Technical integration guides for the VisionGuard AI security platform — APIs, SDKs, and deployment instructions.',
};

export default function DocsPage() {
  return (
    <div className="wrap py-16 max-w-4xl">
      <h1 className="title mb-4">VisionGuard Documentation</h1>
      <p className="text-lg mb-10 text-soft">
        Everything you need to integrate the{' '}
        <Link href="https://visionguard.digital">VisionGuard AI Security Platform</Link> into your
        infrastructure.
      </p>

      <section className="mb-10">
        <h2 className="item mb-2">Quick Start</h2>
        <p className="text-soft">
          Connect your camera feeds to the VisionGuard API in minutes. Our REST API accepts RTSP,
          HLS, and direct video upload streams.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="item mb-2">API Reference</h2>
        <p className="text-soft">
          Full endpoint documentation for threat detection, analytics retrieval, alert configuration,
          and user management is available to registered platform users.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="item mb-2">Deployment</h2>
        <p className="text-soft">
          VisionGuard supports cloud, on-premise, and hybrid deployments. Docker images and
          Kubernetes Helm charts are provided for enterprise installations.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="item mb-2">Webhooks &amp; Integrations</h2>
        <p className="text-soft">
          Configure outbound webhooks to connect VisionGuard alerts with Slack, PagerDuty, Microsoft
          Teams, or any custom endpoint.
        </p>
      </section>
    </div>
  );
}
