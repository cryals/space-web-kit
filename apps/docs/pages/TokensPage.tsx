import { useState } from 'react';
import {
  getMotionTokens,
  primitives,
  SEMANTIC_TOKEN_GROUPS,
  SWK_THEMES,
  type SwkMotionScheme,
  type SwkThemeId,
} from '@swk/design-system';
import { Button } from '@swk/components';
import { CodeBlock } from '../components/CodeBlock';

interface TokensPageProps {
  theme: SwkThemeId;
  onThemeChange: (theme: SwkThemeId) => void;
  motionScheme: SwkMotionScheme;
  onMotionSchemeChange: (scheme: SwkMotionScheme) => void;
}

const MOTION_SCSS_SNIPPET = `// Material Design 3 Expressive: строгое разделение Spatial и Effects
.swk-control {
  transition:
    // Spatial (ζ = 0.6–0.8, overshoot разрешён) — только transform/size/position
    transform var(--swk-motion-spatial-fast-duration) var(--swk-motion-spatial-fast-curve),
    // Effects (ζ = 1.0, без overshoot) — только color/bg/border/opacity
    background-color var(--swk-motion-effects-fast-duration) var(--swk-motion-effects-fast-curve),
    border-color var(--swk-motion-effects-fast-duration) var(--swk-motion-effects-fast-curve);
}`;

const MOTION_SBOX_CSHARP_SNIPPET = `// Layer C — S&box Razor Panels (Source 2 C# Spring Physics)
// Те же композитные константы M3 Expressive (damping ζ, stiffness k)
public readonly record struct SwkSpring(float Damping, float Stiffness)
{
    public static readonly SwkSpring SpatialFast    = new(0.6f, 800f);
    public static readonly SwkSpring SpatialDefault = new(0.8f, 380f);
    public static readonly SwkSpring SpatialSlow    = new(0.8f, 200f);

    public static readonly SwkSpring EffectsFast    = new(1.0f, 3800f);
    public static readonly SwkSpring EffectsDefault = new(1.0f, 1600f);
    public static readonly SwkSpring EffectsSlow    = new(1.0f, 800f);
}`;

export function TokensPage({
  theme,
  onThemeChange,
  motionScheme,
  onMotionSchemeChange,
}: TokensPageProps) {
  const [testedRows, setTestedRows] = useState<Record<string, boolean>>({});
  const activeMotionTokens = getMotionTokens(motionScheme);

  const triggerRow = (id: string) => {
    setTestedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const triggerAllRows = () => {
    const anyOff = activeMotionTokens.some((t) => !testedRows[t.id]);
    const next: Record<string, boolean> = {};
    for (const tok of activeMotionTokens) {
      next[tok.id] = anyOff;
    }
    setTestedRows(next);
  };

  return (
    <div className="docs-page">
      <header className="docs-page-header">
        <div className="docs-page-header__meta">
          <span className="docs-pill docs-pill--info">Layer A · Single Source of Truth</span>
          <span className="docs-pill">M3 Expressive Motion</span>
          <span className="docs-pill">S&amp;box SCSS Portable</span>
        </div>
        <h1 className="docs-h1">Design System &amp; Tokens</h1>
        <p className="docs-lead">
          Трёхуровневая система токенов (Primitives → Semantic Themes → Component Variables) и физика движения Material Design 3 Expressive. Все компоненты читают только CSS-переменные с префиксом <code>--swk-*</code> без случайных цветов и таймингов.
        </p>
      </header>

      <section className="docs-section">
        <h2 className="docs-h2">Темы оформления</h2>
        <div className="docs-three-col">
          {SWK_THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`docs-theme-card ${theme === t.id ? 'is-active' : ''}`}
              onClick={() => onThemeChange(t.id)}
            >
              <div className="docs-theme-card__head">
                <strong>{t.name}</strong>
                <span className="docs-pill">{t.mode}</span>
              </div>
              <div className="docs-theme-card__origin">{t.origin}</div>
              <p className="docs-muted">{t.description}</p>
              <div className="docs-swatch-strip">
                {Object.entries(t.swatches).map(([key, hex]) => (
                  <div key={key} className="docs-swatch-chip" title={`${key}: ${hex}`}>
                    <span style={{ backgroundColor: hex }} />
                    <code>{key}</code>
                  </div>
                ))}
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <div className="docs-section-head">
          <div>
            <h2 className="docs-h2">Motion Physics System - Material Design 3 Expressive</h2>
            <p className="docs-muted">
              Spatial-пружины (<code>damping 0.6 / 0.8</code>) отвечают за перемещение, масштаб и поворот с выразительным overshoot. Effects-пружины (<code>damping 1.0</code>) отвечают за цвет, фон, обводку и прозрачность строго без overshoot.
            </p>
          </div>
          <div className="docs-row-wrap">
            <div className="docs-segmented" role="group" aria-label="Motion Scheme">
              <button
                type="button"
                className={`docs-segmented__btn ${motionScheme === 'expressive' ? 'is-active' : ''}`}
                onClick={() => onMotionSchemeChange('expressive')}
              >
                M3 Expressive (Default)
              </button>
              <button
                type="button"
                className={`docs-segmented__btn ${motionScheme === 'standard' ? 'is-active' : ''}`}
                onClick={() => onMotionSchemeChange('standard')}
              >
                M3 Standard
              </button>
            </div>
            <Button size="small" variant="primary" icon="play_arrow" onClick={triggerAllRows}>
              Test All Springs
            </Button>
          </div>
        </div>

        <div className="docs-two-col">
          {activeMotionTokens.map((tok) => {
            const active = Boolean(testedRows[tok.id]);
            return (
              <div key={tok.id} className="docs-motion-card">
                <div className="docs-motion-card__head">
                  <div className="docs-motion-name">
                    <strong>{tok.label}</strong>
                    <span
                      className={`docs-pill ${tok.kind === 'spatial' ? 'docs-pill--review' : ''}`}
                    >
                      {tok.kind} · {tok.speed}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="docs-mini-btn"
                    onClick={() => triggerRow(tok.id)}
                  >
                    {active ? 'Reset' : 'Play'}
                  </button>
                </div>

                <div
                  className={`docs-motion-test-track docs-motion-test-track--${tok.kind}`}
                  onClick={() => triggerRow(tok.id)}
                  title="Кликните для запуска пружины"
                >
                  {tok.kind === 'spatial' ? (
                    <>
                      <span className="docs-motion-target-marker" aria-hidden="true" />
                      <span
                        className={`docs-motion-test-puck ${active ? 'is-toggled' : ''}`}
                        style={{
                          transition: `transform ${tok.durationMs}ms ${tok.curve}`,
                        }}
                      />
                    </>
                  ) : (
                    <span
                      className={`docs-motion-test-glow ${active ? 'is-toggled' : ''}`}
                      style={{
                        transition: `opacity ${tok.durationMs}ms ${tok.curve}, background-color ${tok.durationMs}ms ${tok.curve}`,
                      }}
                    >
                      {active ? 'ζ = 1.0 · ZERO OVERSHOOT' : 'CLICK PLAY TO TEST'}
                    </span>
                  )}
                </div>

                <div className="docs-motion-card__specs">
                  <code className="docs-inline-code">
                    ζ = {tok.damping} · k = {tok.stiffness} · {tok.durationMs}ms
                  </code>
                  <code className="docs-inline-code">{tok.curve}</code>
                  <code className="docs-inline-code">
                    {tok.cssCurveVar.replace('-curve', '-{curve|duration}')}
                  </code>
                </div>

                <div className="docs-token-role">{tok.usage}</div>
              </div>
            );
          })}
        </div>

        <CodeBlock
          tabs={[
            { id: 'scss', label: 'SCSS (Web & S&box)', code: MOTION_SCSS_SNIPPET },
            { id: 'sbox', label: 'S&box C# (SwkSpring)', code: MOTION_SBOX_CSHARP_SNIPPET },
          ]}
        />
      </section>

      <section className="docs-section">
        <h2 className="docs-h2">Semantic Tokens (текущая тема: {theme})</h2>
        <div className="docs-two-col">
          {SEMANTIC_TOKEN_GROUPS.map((group) => (
            <div key={group.group} className="docs-panel">
              <h3 className="docs-h3">{group.group}</h3>
              <div className="docs-token-list">
                {group.tokens.map((tok) => (
                  <div key={tok.name} className="docs-token-item">
                    <span
                      className="docs-token-preview"
                      style={{ backgroundColor: `var(${tok.name})` }}
                    />
                    <div>
                      <code className="docs-inline-code">{tok.name}</code>
                      <div className="docs-token-role">{tok.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2 className="docs-h2">Spacing, Radii &amp; Typography</h2>
        <div className="docs-three-col">
          <div className="docs-panel">
            <h3 className="docs-h3">Spacing Scale</h3>
            <div className="docs-scale-list">
              {Object.entries(primitives.spacing).map(([key, val]) => (
                <div key={key} className="docs-scale-row">
                  <code>--swk-space-{key}</code>
                  <span className="docs-scale-bar" style={{ width: val }} />
                  <span className="docs-muted">{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="docs-panel">
            <h3 className="docs-h3">Border Radius &amp; Chamfers</h3>
            <div className="docs-scale-list">
              {Object.entries(primitives.radius).map(([key, val]) => (
                <div key={key} className="docs-scale-row">
                  <code>--swk-radius-{key}</code>
                  <span className="docs-radius-box" style={{ borderRadius: val }} />
                  <span className="docs-muted">{val}</span>
                </div>
              ))}
              {Object.entries(primitives.chamfer).map(([key, val]) => (
                <div key={key} className="docs-scale-row">
                  <code>--swk-chamfer-{key}</code>
                  <span className="docs-muted">45° cut · {val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="docs-panel">
            <h3 className="docs-h3">Typography Scale</h3>
            <div className="docs-scale-list">
              {Object.entries(primitives.typography.fontSize).map(([key, val]) => (
                <div key={key} className="docs-scale-row">
                  <code>--swk-text-{key}</code>
                  <span style={{ fontSize: val }}>Aa</span>
                  <span className="docs-muted">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
