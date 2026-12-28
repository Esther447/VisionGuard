import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  // Hidden from search until the company confirms this product exists as described.
  robots: { index: false, follow: true },
  title: 'Features',
  description:
    'Explore VisionGuard features: real-time computer vision monitoring, AI threat detection, and automated security analytics.',
};

export default function FeaturesPage() {
  return (
    <div className="wrap py-16 max-w-4xl">
      <h1 className="title mb-4">VisionGuard Platform Features</h1>
      <p className="text-lg mb-10 text-soft">
        <Link href="https://visionguard.digital">VisionGuard AI Security Platform</Link> delivers
        enterprise-grade computer vision capabilities for modern security operations.
      </p>

      <section className="mb-10">
        <h2 className="item mb-2">Real-Time Computer Vision Monitoring</h2>
        <p className="text-soft">
          VisionGuard processes live video streams using deep learning models to detect anomalies,
          unauthorized access, and suspicious behaviour the moment they occur.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="item mb-2">AI-Powered Threat Detection</h2>
        <p className="text-soft">
          Our models are trained on diverse security scenarios, enabling accurate identification of
          threats across retail, industrial, and enterprise environments with minimal false positives.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="item mb-2">Automated Security Analytics</h2>
        <p className="text-soft">
          VisionGuard automatically generates incident reports, heatmaps, and trend analytics,
          giving security teams actionable intelligence without manual review.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="item mb-2">Real-Time Alerts</h2>
        <p className="text-soft">
          Instant notifications via email, SMS, or webhook integrations ensure your team responds
          to threats within seconds of detection.
        </p>
      </section>
    </div>
  );
}
