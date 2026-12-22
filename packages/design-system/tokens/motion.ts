// SPACE-WEB-KIT — Layer A: Material Design 3 Expressive Motion Physics System
// Official M3 Expressive & Standard spring tokens + Web cubic-bezier conversions.
// Spec reference: https://m3.material.io/styles/motion/overview/specs
//
// Core M3 Expressive rule:
// - Spatial springs (damping 0.6–0.8, overshoot allowed): position, scale, size, rotation, corners.
// - Effects springs (damping 1.0, ZERO overshoot): opacity, color, background-color, border-color, shadow.

export type SwkMotionScheme = 'expressive' | 'standard';
export type SwkMotionKind = 'spatial' | 'effects';
export type SwkMotionSpeed = 'fast' | 'default' | 'slow';

export interface SwkMotionTokenSpec {
  id: `${SwkMotionKind}-${SwkMotionSpeed}`;
  label: string;
  kind: SwkMotionKind;
  speed: SwkMotionSpeed;
  damping: number;
  stiffness: number;
  curve: string;
  durationMs: number;
  cssCurveVar: string;
  cssDurationVar: string;
  usage: string;
}

export const SWK_MOTION_EXPRESSIVE: readonly SwkMotionTokenSpec[] = [
  {
    id: 'spatial-fast',
    label: 'Expressive Fast Spatial',
    kind: 'spatial',
    speed: 'fast',
    damping: 0.6,
    stiffness: 800,
    curve: 'cubic-bezier(0.42, 1.67, 0.21, 0.90)',
    durationMs: 350,
    cssCurveVar: '--swk-motion-spatial-fast-curve',
    cssDurationVar: '--swk-motion-spatial-fast-duration',
    usage: 'Кнопки, чекбоксы, радио, переключатели, иконки, тултипы, быстрые микро-реакции.',
  },
  {
    id: 'spatial-default',
    label: 'Expressive Default Spatial',
    kind: 'spatial',
    speed: 'default',
    damping: 0.8,
    stiffness: 380,
    curve: 'cubic-bezier(0.38, 1.21, 0.22, 1.00)',
    durationMs: 500,
    cssCurveVar: '--swk-motion-spatial-default-curve',
    cssDurationVar: '--swk-motion-spatial-default-duration',
    usage: 'Dropdown, Dropnav, Dropbar, Modal, Accordion, тосты Notification, шкалы Progress.',
  },
  {
    id: 'spatial-slow',
    label: 'Expressive Slow Spatial',
    kind: 'spatial',
    speed: 'slow',
    damping: 0.8,
    stiffness: 200,
    curve: 'cubic-bezier(0.39, 1.29, 0.35, 0.98)',
    durationMs: 650,
    cssCurveVar: '--swk-motion-spatial-slow-curve',
    cssDurationVar: '--swk-motion-spatial-slow-duration',
    usage: 'Крупные переходы: Off-canvas панели, Lightbox, полноэкранные модалки и слайдшоу.',
  },
  {
    id: 'effects-fast',
    label: 'Expressive Fast Effects',
    kind: 'effects',
    speed: 'fast',
    damping: 1,
    stiffness: 3800,
    curve: 'cubic-bezier(0.31, 0.94, 0.34, 1.00)',
    durationMs: 150,
    cssCurveVar: '--swk-motion-effects-fast-curve',
    cssDurationVar: '--swk-motion-effects-fast-duration',
    usage: 'Цвет, фон, тонкая 1px обводка, hover/focus-подсветка и быстрый fade (без overshoot).',
  },
  {
    id: 'effects-default',
    label: 'Expressive Default Effects',
    kind: 'effects',
    speed: 'default',
    damping: 1,
    stiffness: 1600,
    curve: 'cubic-bezier(0.34, 0.80, 0.34, 1.00)',
    durationMs: 200,
    cssCurveVar: '--swk-motion-effects-default-curve',
    cssDurationVar: '--swk-motion-effects-default-duration',
    usage: 'Прозрачность меню, подложек, оверлеев и карточек (критическое демпфирование ζ = 1).',
  },
  {
    id: 'effects-slow',
    label: 'Expressive Slow Effects',
    kind: 'effects',
    speed: 'slow',
    damping: 1,
    stiffness: 800,
    curve: 'cubic-bezier(0.34, 0.88, 0.34, 1.00)',
    durationMs: 300,
    cssCurveVar: '--swk-motion-effects-slow-curve',
    cssDurationVar: '--swk-motion-effects-slow-duration',
    usage: 'Полноэкранные затемнения backdrop, смена фоновых слоёв и длинный fade.',
  },
] as const;

export const SWK_MOTION_STANDARD: readonly SwkMotionTokenSpec[] = [
  {
    id: 'spatial-fast',
    label: 'Standard Fast Spatial',
    kind: 'spatial',
    speed: 'fast',
    damping: 0.9,
    stiffness: 1400,
    curve: 'cubic-bezier(0.27, 1.06, 0.18, 1.00)',
    durationMs: 350,
    cssCurveVar: '--swk-motion-spatial-fast-curve',
    cssDurationVar: '--swk-motion-spatial-fast-duration',
    usage: 'Сдержанная пространственная пружина для малых контролов.',
  },
  {
    id: 'spatial-default',
    label: 'Standard Default Spatial',
    kind: 'spatial',
    speed: 'default',
    damping: 0.9,
    stiffness: 700,
    curve: 'cubic-bezier(0.27, 1.06, 0.18, 1.00)',
    durationMs: 500,
    cssCurveVar: '--swk-motion-spatial-default-curve',
    cssDurationVar: '--swk-motion-spatial-default-duration',
    usage: 'Сдержанная пружина для меню, модалок и раскрывающихся блоков.',
  },
  {
    id: 'spatial-slow',
    label: 'Standard Slow Spatial',
    kind: 'spatial',
    speed: 'slow',
    damping: 0.9,
    stiffness: 300,
    curve: 'cubic-bezier(0.27, 1.06, 0.18, 1.00)',
    durationMs: 750,
    cssCurveVar: '--swk-motion-spatial-slow-curve',
    cssDurationVar: '--swk-motion-spatial-slow-duration',
    usage: 'Плавные полноэкранные и боковые переходы с минимальным overshoot.',
  },
  {
    id: 'effects-fast',
    label: 'Standard Fast Effects',
    kind: 'effects',
    speed: 'fast',
    damping: 1,
    stiffness: 3800,
    curve: 'cubic-bezier(0.31, 0.94, 0.34, 1.00)',
    durationMs: 150,
    cssCurveVar: '--swk-motion-effects-fast-curve',
    cssDurationVar: '--swk-motion-effects-fast-duration',
    usage: 'Цвет, фон, границы и быстрый fade (ζ = 1).',
  },
  {
    id: 'effects-default',
    label: 'Standard Default Effects',
    kind: 'effects',
    speed: 'default',
    damping: 1,
    stiffness: 1600,
    curve: 'cubic-bezier(0.34, 0.80, 0.34, 1.00)',
    durationMs: 200,
    cssCurveVar: '--swk-motion-effects-default-curve',
    cssDurationVar: '--swk-motion-effects-default-duration',
    usage: 'Прозрачность оверлеев и поверхностей (ζ = 1).',
  },
  {
    id: 'effects-slow',
    label: 'Standard Slow Effects',
    kind: 'effects',
    speed: 'slow',
    damping: 1,
    stiffness: 800,
    curve: 'cubic-bezier(0.34, 0.88, 0.34, 1.00)',
    durationMs: 300,
    cssCurveVar: '--swk-motion-effects-slow-curve',
    cssDurationVar: '--swk-motion-effects-slow-duration',
    usage: 'Длинный fade фонов и backdrop-слоёв (ζ = 1).',
  },
] as const;

export function getMotionTokens(scheme: SwkMotionScheme): readonly SwkMotionTokenSpec[] {
  return scheme === 'standard' ? SWK_MOTION_STANDARD : SWK_MOTION_EXPRESSIVE;
}

/**
 * Analytical M3 damped harmonic spring evaluator (mass = 1, x(0) = 0 -> target = 1, v(0) = 0).
 * Identical physics math ports directly to S&box C# Panel.Tick().
 */
export function evaluateM3Spring(dampingRatio: number, stiffness: number, timeSeconds: number): number {
  if (timeSeconds <= 0) return 0;
  const omega0 = Math.sqrt(Math.max(1, stiffness));
  const zeta = Math.max(0.05, dampingRatio);

  if (zeta < 1) {
    // Underdamped (M3 Expressive spatial springs -> energetic overshoot)
    const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
    const decay = Math.exp(-zeta * omega0 * timeSeconds);
    return 1 - decay * (Math.cos(omegaD * timeSeconds) + (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(omegaD * timeSeconds));
  }
  if (Math.abs(zeta - 1) < 1e-4) {
    // Critically damped (M3 Effects springs -> fastest settle, zero overshoot)
    const decay = Math.exp(-omega0 * timeSeconds);
    return 1 - decay * (1 + omega0 * timeSeconds);
  }
  // Overdamped
  const r1 = -omega0 * (zeta - Math.sqrt(zeta * zeta - 1));
  const r2 = -omega0 * (zeta + Math.sqrt(zeta * zeta - 1));
  const c2 = r1 / (r1 - r2);
  const c1 = 1 - c2;
  return 1 - (c1 * Math.exp(r1 * timeSeconds) + c2 * Math.exp(r2 * timeSeconds));
}
