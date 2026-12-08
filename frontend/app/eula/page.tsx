import type { Metadata } from "next";

export const metadata: Metadata = { title: "End User License Agreement" };

export default function EulaPage() {
  return (
    <main id="content" className="reading-page">
      <h1>End User License Agreement</h1>
      <p className="notice">Draft for review. Confirm the operator, contact details, and final terms before publishing.</p>

      <h2>Use of Preflog</h2>
      <p>Preflog is intended for evaluating the performance of web applications. Only submit targets you control or have explicit permission to test. Follow the policies of the hosting services involved.</p>

      <h2>Vercel access</h2>
      <p>By connecting a Vercel project, you authorize Preflog to use the access you grant for deployment verification. You can revoke that access by uninstalling Preflog from Vercel.</p>

      <h2>Operator and contact</h2>
      <p>Operator: [Preflog operator name]<br />Contact: [public support email]</p>
    </main>
  );
}
