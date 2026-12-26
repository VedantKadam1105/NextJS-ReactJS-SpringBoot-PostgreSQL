"use client";

export default function ErrorPage() {
  return (
    <main className="container">
      <div className="card">
        <h2>Something went wrong</h2>
        <p className="muted">Check that the backend and database are running.</p>
        <div className="actions">
          <button className="btn primary" onClick={() => window.location.reload()}>Try again</button>
        </div>
      </div>
    </main>
  );
}