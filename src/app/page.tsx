export default function HomePage() {
  return (
    <main className="ffa-foundation-main">
      <div className="ffa-foundation-content">
        <div className="ffa-foundation-logo-wrap">
          <img
            src="/brand/logo.svg"
            alt="Fortune Football Academy"
            width={264}
            height={66}
            className="ffa-foundation-logo ffa-foundation-logo-light"
          />
          <img
            src="/brand/logo-light.svg"
            alt="Fortune Football Academy"
            width={264}
            height={66}
            className="ffa-foundation-logo ffa-foundation-logo-dark"
          />
        </div>
        <h1 className="ffa-foundation-title">Fortune Football Academy</h1>
        <p className="ffa-foundation-tagline">Every touch counts.</p>
        <p className="ffa-foundation-status">
          Application foundation is running.
        </p>
      </div>
    </main>
  );
}
