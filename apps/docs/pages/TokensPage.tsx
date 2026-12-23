import { useState } from 'react';
import {
  getMotionTokens,
  primitives,
  SEMANTIC_TOKEN_GROUPS,
  SWK_MOTION_SCHEMES,
  SWK_PALETTES,
  type SwkColorMode,
  type SwkMotionScheme,
  type SwkPaletteId,
} from '@swk/design-system';
import { Button, ButtonGroup, Dropdown, Icon } from '@swk/components';
import { CodeBlock } from '../components/CodeBlock';
import { SegmentedControl } from '../components/SegmentedControl';

interface TokensPageProps {
  palette: SwkPaletteId;
  onPaletteChange: (palette: SwkPaletteId) => void;
  colorMode: SwkColorMode;
  onColorModeChange: (mode: SwkColorMode) => void;
  motionScheme: SwkMotionScheme;
  onMotionSchemeChange: (scheme: SwkMotionScheme) => void;
}

const MOTION_SCSS_SNIPPET = `// Material Design 3 Expressive: 1:1 Web & S&box Razor Panels parity
.swk-control {
  transition:
    // Spatial (ζ = 0.6–0.8, overshoot разрешён) — transform, border-radius, flex-grow
    transform var(--swk-motion-spatial-fast-duration) var(--swk-motion-spatial-fast-curve),
    border-radius var(--swk-motion-spatial-fast-duration) var(--swk-motion-spatial-fast-curve),
    // Effects (ζ = 1.0, без overshoot) — color, background-color, border-color, opacity
    background-color var(--swk-motion-effects-fast-duration) var(--swk-motion-effects-fast-curve),
    border-color var(--swk-motion-effects-fast-duration) var(--swk-motion-effects-fast-curve);
}

// S&box :intro / :outro зеркалит React usePresence (.swk-is-exiting) 1:1
.swk-surface {
  transform-origin: top left;
  transition:
    transform var(--swk-motion-spatial-default-duration) var(--swk-motion-spatial-default-curve),
    opacity var(--swk-motion-effects-fast-duration) var(--swk-motion-effects-fast-curve);

  &:intro { opacity: 0; transform: translateY(-8px) scale(0.92); }
  &:outro {
    opacity: 0;
    transform: translateY(-4px) scale(0.96);
    transition:
      transform var(--swk-motion-exit-fast-duration) var(--swk-motion-exit-curve),
      opacity var(--swk-motion-exit-fast-duration) var(--swk-motion-exit-curve);
  }
}`;

const MOTION_SBOX_CSHARP_SNIPPET = `// Layer C — S&box Razor Panels (Source 2 C# Spring Physics & Profiles)
// Те же константы M3 Expressive (damping ζ, stiffness k) и 4 профиля (Expressive / Standard / Reduced / Off)
public enum SwkMotionScheme { Expressive, Standard, Reduced, Off }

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
  palette,
  onPaletteChange,
  colorMode,
  onColorModeChange,
  motionScheme,
  onMotionSchemeChange,
}: TokensPageProps) {
  const [testedRows, setTestedRows] = useState<Record<string, boolean>>({});
  const [groupSel, setGroupSel] = useState<'a' | 'b' | 'c'>('b');
  const activeMotionTokens = getMotionTokens(motionScheme);
  const activeSchemeMeta =
    SWK_MOTION_SCHEMES.find((s) => s.id === motionScheme) ?? SWK_MOTION_SCHEMES[0];
  const activePaletteMeta =
    SWK_PALETTES.find((p) => p.id === palette) ?? SWK_PALETTES[0];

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
          <span className="docs-pill">1:1 Web &amp; S&amp;box Parity</span>
        </div>
        <h1 className="docs-h1">Design System &amp; Tokens</h1>
        <p className="docs-lead">
          Трёхуровневая система токенов (Primitives → Semantic Themes → Component Variables) и физика движения Material Design 3 Expressive с 4 профилями (<code>Expressive</code>, <code>Standard</code>, <code>Reduced</code>, <code>Off</code>). Все 81 компонент и оболочка документации читают единые CSS-переменные <code>--swk-*</code>.
        </p>
      </header>

      <section className="docs-section">
        <div className="docs-section-head">
          <h2 className="docs-h2">Палитры и режим оформления</h2>
          <SegmentedControl
            options={[
              {
                id: 'dark',
                label: (
                  <>
                    <Icon name="dark_mode" size={14} />
                    <span>Dark</span>
                  </>
                ),
              },
              {
                id: 'light',
                label: (
                  <>
                    <Icon name="light_mode" size={14} />
                    <span>Light</span>
                  </>
                ),
              },
            ]}
            value={colorMode}
            onChange={onColorModeChange}
            ariaLabel="Color Mode"
          />
        </div>
        <div className="docs-two-col">
          {SWK_PALETTES.map((p) => {
            const activeSwatches = colorMode === 'light' ? p.lightSwatches : p.swatches;
            return (
              <button
                key={p.id}
                type="button"
                className={`docs-theme-card ${palette === p.id ? 'is-active' : ''}`}
                onClick={() => onPaletteChange(p.id)}
              >
                <div className="docs-theme-card__head">
                  <strong>{p.name}</strong>
                  <span className="docs-pill">{colorMode}</span>
                </div>
                <div className="docs-theme-card__origin">{p.origin}</div>
                <p className="docs-muted">{p.description}</p>
                <div className="docs-swatch-strip">
                  {Object.entries(activeSwatches).map(([key, hex]) => (
                    <div key={key} className="docs-swatch-chip" title={`${key}: ${hex}`}>
                      <span style={{ backgroundColor: hex }} />
                      <code>{key}</code>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="docs-section">
        <div className="docs-section-head">
          <div>
            <h2 className="docs-h2">Motion Physics System - Material Design 3 Expressive</h2>
            <p className="docs-muted">{activeSchemeMeta.description}</p>
          </div>
          <div className="docs-row-wrap">
            <SegmentedControl
              options={SWK_MOTION_SCHEMES.map((scheme) => ({
                id: scheme.id,
                label: scheme.shortLabel,
                title: scheme.description,
              }))}
              value={motionScheme}
              onChange={onMotionSchemeChange}
              ariaLabel="Motion Scheme"
            />
            <Button size="small" variant="primary" icon="play_arrow" onClick={triggerAllRows}>
              Test All Springs
            </Button>
          </div>
        </div>

        <div className="docs-panel">
          <div className="docs-section-head">
            <div>
              <h3 className="docs-h3" style={{ marginBottom: 2 }}>
                Live M3E Morph &amp; Cascade Sandbox ({activeSchemeMeta.label})
              </h3>
              <p className="docs-muted">
                Зажмите кнопки для проверки морфинга фасок/углов, переключите связанную группу и откройте меню с каскадом и плавным exit.
              </p>
            </div>
            <div className="docs-row-wrap">
              <ButtonGroup>
                <Button size="small" icon="shield" selected={groupSel === 'a'} onClick={() => setGroupSel('a')}>
                  Safe
                </Button>
                <Button size="small" icon="bolt" selected={groupSel === 'b'} onClick={() => setGroupSel('b')}>
                  Boost
                </Button>
                <Button size="small" variant="danger" icon="lock" selected={groupSel === 'c'} onClick={() => setGroupSel('c')}>
                  Lock
                </Button>
              </ButtonGroup>
              <Dropdown
                mode="click"
                position="bottom-right"
                trigger={<Button size="small" variant="primary" icon="expand_more" iconPosition="right">Test Menu Cascade</Button>}
                items={[
                  { id: 'h1', type: 'header', label: 'M3E Sequence' },
                  { id: '1', label: 'Spatial Fast Enter', icon: 'bolt', active: true, shortcut: '350ms' },
                  { id: '2', label: 'Staggered Items', icon: 'layers', shortcut: '26ms' },
                  { id: '3', label: 'Snappy Exit', icon: 'close', shortcut: '130ms' },
                  { id: 'd1', type: 'divider' },
                  { id: '4', label: 'Emergency Purge', icon: 'delete', danger: true },
                ]}
              />
            </div>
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
                      {active ? `ζ = ${tok.damping} · ZERO OVERSHOOT` : 'CLICK PLAY TO TEST'}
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
            { id: 'scss', label: 'SCSS (Web & S&box :intro/:outro)', code: MOTION_SCSS_SNIPPET },
            { id: 'sbox', label: 'S&box C# (SwkSpring)', code: MOTION_SBOX_CSHARP_SNIPPET },
          ]}
        />
      </section>

      <section className="docs-section">
        <h2 className="docs-h2">
          Semantic Tokens (текущая палитра: {activePaletteMeta.name} · {colorMode})
        </h2>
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
