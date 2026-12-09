"use client";

export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f7f7f7",
          color: "#2f3a4b",
          fontFamily: "system-ui, sans-serif",
          padding: "24px",
        }}
      >
        <main style={{ maxWidth: "480px", textAlign: "center" }}>
          <p style={{ fontSize: "56px", margin: 0, color: "#e0a800" }}>Oops</p>
          <h1 style={{ fontSize: "24px", margin: "16px 0 8px" }}>CommunityCare needs a refresh</h1>
          <p style={{ lineHeight: 1.7, color: "#5b6575", margin: 0 }}>
            Something unexpected happened while loading the app. Reload the page and the community
            events will be waiting for you.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "24px",
              border: 0,
              borderRadius: "8px",
              background: "#e0a800",
              color: "#24303f",
              padding: "10px 20px",
              fontSize: "14px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Reload CommunityCare
          </button>
        </main>
      </body>
    </html>
  );
}
