import type { ComponentSpec } from '@swk/design-system';
import { CodeBlock } from './CodeBlock';

interface SpecTableProps {
  spec: ComponentSpec;
}

export function SpecTable({ spec }: SpecTableProps) {
  return (
    <div className="docs-spec">
      <section className="docs-section">
        <h2 className="docs-h2">API: Properties</h2>
        <div className="docs-table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Default</th>
                <th>S&amp;box Param</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {spec.properties.map((prop) => (
                <tr key={prop.name}>
                  <td>
                    <code className="docs-inline-code">{prop.name}</code>
                  </td>
                  <td>
                    <code className="docs-type-code">{prop.type}</code>
                  </td>
                  <td>
                    <code className="docs-inline-code">{prop.defaultValue}</code>
                  </td>
                  <td>
                    <code className="docs-inline-code">{prop.sboxParamType ?? '—'}</code>
                  </td>
                  <td>{prop.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="docs-two-col">
        <section className="docs-section">
          <h2 className="docs-h2">Events</h2>
          <div className="docs-table-wrap">
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Payload</th>
                  <th>S&amp;box Callback</th>
                </tr>
              </thead>
              <tbody>
                {spec.events.map((ev) => (
                  <tr key={ev.name}>
                    <td>
                      <code className="docs-inline-code">{ev.name}</code>
                    </td>
                    <td>
                      <code className="docs-type-code">{ev.payload}</code>
                    </td>
                    <td>
                      <code className="docs-inline-code">{ev.sboxCallback ?? '—'}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-h2">Sizes</h2>
          <div className="docs-table-wrap">
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Height</th>
                  <th>Padding X</th>
                  <th>Font</th>
                  <th>Icon</th>
                </tr>
              </thead>
              <tbody>
                {spec.sizes.map((s) => (
                  <tr key={s.name}>
                    <td>
                      <code className="docs-inline-code">{s.name}</code>
                    </td>
                    <td>{s.height}</td>
                    <td>{s.paddingX}</td>
                    <td>{s.fontSize}</td>
                    <td>{s.iconSize}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <div className="docs-two-col">
        <section className="docs-section">
          <h2 className="docs-h2">States</h2>
          <div className="docs-table-wrap">
            <table className="docs-table">
              <thead>
                <tr>
                  <th>State</th>
                  <th>CSS Hook</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {spec.states.map((st) => (
                  <tr key={st.name}>
                    <td>
                      <code className="docs-inline-code">{st.name}</code>
                    </td>
                    <td>
                      <code className="docs-type-code">{st.cssHook}</code>
                    </td>
                    <td>{st.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-h2">Variants</h2>
          <div className="docs-table-wrap">
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Variant</th>
                  <th>Intent</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {spec.variants.map((v) => (
                  <tr key={v.name}>
                    <td>
                      <code className="docs-inline-code">{v.name}</code>
                    </td>
                    <td>{v.intent}</td>
                    <td>{v.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="docs-section">
        <h2 className="docs-h2">Layout Rules &amp; Design Tokens</h2>
        <div className="docs-two-col">
          <div className="docs-panel">
            <h3 className="docs-h3">Layout Rules</h3>
            <ul className="docs-list">
              {spec.layoutRules.map((rule, idx) => (
                <li key={idx}>{rule}</li>
              ))}
            </ul>
          </div>
          <div className="docs-table-wrap">
            <table className="docs-table">
              <thead>
                <tr>
                  <th>Design Token</th>
                  <th>Purpose</th>
                </tr>
              </thead>
              <tbody>
                {spec.tokens.map((t) => (
                  <tr key={t.token}>
                    <td>
                      <code className="docs-type-code">{t.token}</code>
                    </td>
                    <td>{t.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="docs-section">
        <div className="docs-section-head">
          <h2 className="docs-h2">Layer C: Future S&amp;box Razor Panel Specification</h2>
          <span className="docs-pill docs-pill--info">Blueprint Only · Not Implemented Yet</span>
        </div>
        <div className="docs-sbox-meta">
          <div className="docs-kv">
            <span>Razor Component</span>
            <code>{spec.sbox.razorClassName}.razor</code>
          </div>
          <div className="docs-kv">
            <span>Stylesheet</span>
            <code>{spec.sbox.stylesheetFile}</code>
          </div>
          <div className="docs-kv">
            <span>Base Class</span>
            <code>{spec.sbox.basePanel}</code>
          </div>
        </div>
        <div className="docs-two-col">
          <div className="docs-panel">
            <h3 className="docs-h3">Layout &amp; Styling Portability</h3>
            <ul className="docs-list">
              {[...spec.sbox.layoutNotes, ...spec.sbox.stylingNotes].map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
          <div className="docs-panel">
            <h3 className="docs-h3">Runtime Compatibility</h3>
            <ul className="docs-list">
              {spec.sbox.compatibilityNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="docs-spacer-sm" />
        <CodeBlock code={spec.sbox.pseudocodeRazor} language="razor (S&box blueprint)" />
      </section>
    </div>
  );
}
