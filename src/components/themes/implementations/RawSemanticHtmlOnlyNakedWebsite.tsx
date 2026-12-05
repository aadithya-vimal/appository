"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface RawHtmlProps {
  isStandalone?: boolean;
}

export const RawSemanticHtmlOnlyNakedWebsite: React.FC<RawHtmlProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [formData, setFormData] = useState({ name: "", email: "", comment: "" });
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className={`relative min-h-screen bg-white text-black font-serif antialiased ${isStandalone ? "" : ""} overflow-x-clip`}>
      <ThemeNavbar slug="raw-html" isStandalone={isStandalone} />
      <div id="hero" className="p-6 sm:p-12">
      {/* Raw HTML Hierarchy */}
      <header>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "0.5rem" }}>
          Naked Semantic HTML Document
        </h1>
        <p><i>Standard User-Agent Stylesheet • Zero CSS Bundles • 100% Accessible</i></p>
        <hr style={{ margin: "1rem 0" }} />
      </header>

      <main style={{ maxWidth: "800px" }}>
        <section>
          <h2>1. The Semantic Document Architecture</h2>
          <p>
            The World Wide Web was conceived as a decentralized medium of structured semantic documents. Before stylesheets, frameworks, and bundlers, browsers rendered pristine typographic hierarchies using pure default user-agent styles.
          </p>
          <ul>
            <li><strong>No JavaScript runtime dependency:</strong> Instant parsing at 0ms.</li>
            <li><strong>Native screen reader accessibility:</strong> Automatic ARIA semantics.</li>
            <li><strong>Universal backward compatibility:</strong> Renders on Netscape 1.0 through modern WebGPU engines.</li>
          </ul>
        </section>

        <section style={{ marginTop: "2rem" }}>
          <h2>2. Tabular Data Representation</h2>
          <div className="w-full overflow-x-auto">
          <table border={1} cellPadding={8} cellSpacing={0} style={{ width: "100%", margin: "1rem 0" }}>
            <thead>
              <tr style={{ backgroundColor: "#f0f0f0" }}>
                <th>Specification Element</th>
                <th>Standard Category</th>
                <th>Browser Support</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>&lt;header&gt;, &lt;nav&gt;, &lt;main&gt;</code></td>
                <td>Structural Landmark</td>
                <td>100% Universal</td>
              </tr>
              <tr>
                <td><code>&lt;table&gt;, &lt;thead&gt;, &lt;tbody&gt;</code></td>
                <td>Tabular Data</td>
                <td>100% Universal</td>
              </tr>
              <tr>
                <td><code>&lt;form&gt;, &lt;fieldset&gt;, &lt;button&gt;</code></td>
                <td>User Input Controls</td>
                <td>100% Universal</td>
              </tr>
            </tbody>
          </table>
          </div>
        </section>

        <section style={{ marginTop: "2rem" }}>
          <h2>3. Interactive Form Dispatch</h2>
          {submitted ? (
            <p style={{ color: "green", fontWeight: "bold" }}>
              ✓ Thank you. Your semantic form submission was processed.
            </p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <fieldset style={{ padding: "1rem" }}>
                <legend><strong>Direct Document Dispatch</strong></legend>
                <div style={{ marginBottom: "0.75rem" }}>
                  <label htmlFor="name">Full Name: </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div style={{ marginBottom: "0.75rem" }}>
                  <label htmlFor="email">Email Address: </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div style={{ marginBottom: "0.75rem" }}>
                  <label htmlFor="comment">Message Content: </label><br />
                  <textarea
                    id="comment"
                    rows={3}
                    cols={40}
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  />
                </div>
                <button type="submit">Submit Form</button>
              </fieldset>
            </form>
          )}
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="raw-html" footerNote={"© 2026 World Wide Web Consortium (W3C) Semantic Standard Demonstration"} />
    </div>
  );
};
