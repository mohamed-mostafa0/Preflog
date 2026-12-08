import Link from "next/link";

export default function HomePage() {
  return (
    <main id="content" className="home">
      <section className="hero" aria-labelledby="hero-title" data-enter>
        <div className="hero-copy">
          <h1 id="hero-title">Prepare your API for load testing.</h1>
          <p>Organize your endpoints and connect a Vercel project to verify its deployment URL.</p>
          <div className="hero-actions">
            <Link className="button primary" href="/connect/vercel">Connect Vercel</Link>
            <Link className="guide" href="/docs/vercel">Read the Vercel guide</Link>
          </div>
        </div>
        <section className="example" aria-labelledby="example-host">
          <div className="example-header"><span>Target verification</span><span>Example</span></div>
          <div className="example-body">
            <p id="example-host" className="example-host">your-project.vercel.app</p>
            <dl>
              <div><dt>Provider</dt><dd>Vercel</dd></div>
              <div><dt>Status</dt><dd className="verified">Verified</dd></div>
            </dl>
          </div>
        </section>
      </section>
      <section className="workflow" aria-labelledby="workflow-title">
        <h2 id="workflow-title">From deployment to verified target</h2>
        <ol role="list">
          <li><h3>Connect your account</h3><p>Sign in to Preflog and open the Vercel connection screen.</p></li>
          <li><h3>Select a Vercel project</h3><p>Choose which project Preflog can access on Vercel.</p></li>
          <li><h3>Verify the URL</h3><p>Preflog checks that the target hostname is assigned to the project you shared.</p></li>
        </ol>
      </section>
    </main>
  );
}

