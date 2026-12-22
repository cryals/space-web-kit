import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Close } from '../actions';
import { Icon, type SwkIconName } from '../icons';
import { Slidenav } from '../navigation';

// 1. Modal
export interface ModalProps {
  open: boolean;
  title?: string;
  size?: 'default' | 'large' | 'full';
  centered?: boolean;
  onClose: () => void;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Modal({
  open,
  title,
  size = 'default',
  centered = true,
  onClose,
  footer,
  children,
  className,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={['swk-modal-backdrop', !centered && 'swk-modal-backdrop--top']
        .filter(Boolean)
        .join(' ')}
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={['swk-modal', `swk-modal--${size}`, className].filter(Boolean).join(' ')}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="swk-modal__header">
          <h3 className="swk-modal__title">{title}</h3>
          <Close onClick={onClose} />
        </header>
        <div className="swk-modal__body">{children}</div>
        {footer && <footer className="swk-modal__footer">{footer}</footer>}
      </div>
    </div>
  );
}

// 2. Offcanvas
export interface OffcanvasProps {
  open: boolean;
  side?: 'left' | 'right';
  mode?: 'slide' | 'overlay';
  title?: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

export function Offcanvas({
  open,
  side = 'right',
  mode = 'slide',
  title,
  onClose,
  children,
  className,
}: OffcanvasProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="swk-offcanvas-backdrop" onClick={onClose}>
      <aside
        className={[
          'swk-offcanvas',
          `swk-offcanvas--${side}`,
          `swk-offcanvas--${mode}`,
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="swk-offcanvas__header">
          <h3 className="swk-offcanvas__title">{title}</h3>
          <Close onClick={onClose} />
        </header>
        <div className="swk-offcanvas__body">{children}</div>
      </aside>
    </div>
  );
}

// Shared UIkit 12-point drop position union
export type SwkDropPosition =
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'left-top'
  | 'left-center'
  | 'left-bottom'
  | 'right-top'
  | 'right-center'
  | 'right-bottom';

// 3. Dropdown (UIkit parity: click/hover/both modes, 12 positions, multi-column grid, large modifier, aim-aware hover bridge, Escape & outside click)
export interface DropdownItem {
  id: string;
  label?: string;
  description?: string;
  shortcut?: string;
  icon?: SwkIconName;
  active?: boolean;
  danger?: boolean;
  disabled?: boolean;
  type?: 'item' | 'header' | 'divider';
}

export interface DropdownProps {
  trigger: ReactNode;
  items?: DropdownItem[];
  columns?: { title?: string; items: DropdownItem[] }[];
  align?: 'left' | 'right';
  position?: SwkDropPosition;
  mode?: 'click' | 'hover' | 'click, hover';
  size?: 'default' | 'large';
  animation?: 'fade' | 'slide-top' | 'scale-up';
  delayHide?: number;
  onSelect?: (id: string) => void;
  className?: string;
}

export function Dropdown({
  trigger,
  items = [],
  columns,
  align = 'left',
  position,
  mode = 'click',
  size = 'default',
  animation = 'fade',
  delayHide = 380,
  onSelect,
  className,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | null>(null);

  const allowHover = mode.includes('hover');
  const allowClick = mode.includes('click');
  const resolvedPos: SwkDropPosition = position ?? (align === 'right' ? 'bottom-right' : 'bottom-left');

  const clearHide = () => {
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  useEffect(() => () => clearHide(), []);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        clearHide();
        setOpen(false);
        setPinned(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearHide();
        setOpen(false);
        setPinned(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleMouseEnter = () => {
    if (!allowHover) return;
    clearHide();
    setOpen(true);
  };

  const handleMouseLeave = () => {
    if (!allowHover || pinned) return;
    clearHide();
    hideTimer.current = window.setTimeout(() => setOpen(false), delayHide);
  };

  const handleClick = () => {
    if (!allowClick) return;
    clearHide();
    if (open && pinned) {
      setOpen(false);
      setPinned(false);
    } else {
      setOpen(true);
      setPinned(true);
    }
  };

  const renderList = (list: DropdownItem[]) => (
    <div className="swk-dropdown__list">
      {list.map((item) => {
        if (item.type === 'divider') {
          return <div key={item.id} className="swk-dropdown__divider" role="separator" />;
        }
        if (item.type === 'header') {
          return (
            <div key={item.id} className="swk-dropdown__header">
              {item.label}
            </div>
          );
        }
        return (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            disabled={item.disabled}
            className={[
              'swk-dropdown__item',
              item.active && 'is-active',
              item.danger && 'is-danger',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => {
              onSelect?.(item.id);
              clearHide();
              setOpen(false);
              setPinned(false);
            }}
          >
            {item.icon && <Icon name={item.icon} size={15} className="swk-dropdown__icon" />}
            <span className="swk-dropdown__item-main">
              <span>{item.label}</span>
              {item.description && <span className="swk-dropdown__desc">{item.description}</span>}
            </span>
            {item.shortcut && <kbd className="swk-dropdown__kbd">{item.shortcut}</kbd>}
          </button>
        );
      })}
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={['swk-dropdown', className].filter(Boolean).join(' ')}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="swk-dropdown__trigger" onClick={handleClick}>
        {trigger}
      </div>
      {open && (
        <div
          className={[
            'swk-dropdown__menu',
            `swk-drop-pos--${resolvedPos}`,
            `swk-dropdown__menu--${size}`,
            `swk-drop-anim--${animation}`,
            columns && columns.length > 1 && 'swk-dropdown__menu--grid',
          ]
            .filter(Boolean)
            .join(' ')}
          role="menu"
          onMouseEnter={clearHide}
        >
          {columns && columns.length > 0 ? (
            <div
              className="swk-dropdown__columns"
              style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(150px, 1fr))` }}
            >
              {columns.map((col, idx) => (
                <div key={col.title ?? idx} className="swk-dropdown__col">
                  {col.title && <div className="swk-dropdown__header">{col.title}</div>}
                  {renderList(col.items)}
                </div>
              ))}
            </div>
          ) : (
            renderList(items)
          )}
        </div>
      )}
    </div>
  );
}

// 4. Drop (general positioned floating container with aim-aware hover bridge, click pinning, 12 positions, offset & width)
export interface DropProps {
  trigger: ReactNode;
  mode?: 'click' | 'hover' | 'click, hover';
  position?: SwkDropPosition;
  width?: 'default' | 'medium' | 'large';
  offset?: number;
  animation?: 'fade' | 'slide-top' | 'scale-up';
  delayHide?: number;
  children: ReactNode;
  className?: string;
}

export function Drop({
  trigger,
  mode = 'click, hover',
  position = 'bottom-left',
  width = 'default',
  offset = 6,
  animation = 'fade',
  delayHide = 380,
  children,
  className,
}: DropProps) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<number | null>(null);

  const allowHover = mode.includes('hover');
  const allowClick = mode.includes('click');

  const clearHide = () => {
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  useEffect(() => () => clearHide(), []);

  useEffect(() => {
    if (!open) return;
    const onDocDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        clearHide();
        setOpen(false);
        setPinned(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearHide();
        setOpen(false);
        setPinned(false);
      }
    };
    document.addEventListener('mousedown', onDocDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={['swk-drop', className].filter(Boolean).join(' ')}
      onMouseEnter={() => {
        if (!allowHover) return;
        clearHide();
        setOpen(true);
      }}
      onMouseLeave={() => {
        if (!allowHover || pinned) return;
        clearHide();
        hideTimer.current = window.setTimeout(() => setOpen(false), delayHide);
      }}
    >
      <div
        className="swk-drop__trigger"
        onClick={() => {
          if (!allowClick) return;
          clearHide();
          if (open && pinned) {
            setOpen(false);
            setPinned(false);
          } else {
            setOpen(true);
            setPinned(true);
          }
        }}
      >
        {trigger}
      </div>
      {open && (
        <div
          className={[
            'swk-drop__panel',
            `swk-drop-pos--${position}`,
            `swk-drop__panel--w-${width}`,
            `swk-drop-anim--${animation}`,
          ].join(' ')}
          style={{ ['--_drop-offset' as string]: `${offset}px` }}
          onMouseEnter={clearHide}
        >
          {children}
        </div>
      )}
    </div>
  );
}

// 5. Dropbar (UIkit Top/Bottom/Left/Right directions + Default/Large padding)
export interface DropbarProps {
  open: boolean;
  direction?: 'top' | 'bottom' | 'left' | 'right';
  size?: 'default' | 'large';
  onClose?: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Dropbar({
  open,
  direction = 'top',
  size = 'default',
  onClose,
  title,
  children,
  className,
}: DropbarProps) {
  useEffect(() => {
    if (!open || !onClose) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className={[
        'swk-dropbar',
        `swk-dropbar--${direction}`,
        `swk-dropbar--${size}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {(title || onClose) && (
        <div className="swk-dropbar__head">
          <span className="swk-dropbar__title">{title}</span>
          {onClose && <Close size="small" onClick={onClose} />}
        </div>
      )}
      <div className="swk-dropbar__body">{children}</div>
    </div>
  );
}

// 6. Tooltip (All 8 UIkit positions + show delay + smart viewport edge clamping + WAI-ARIA)
export type SwkTooltipPosition =
  | 'top'
  | 'top-left'
  | 'top-right'
  | 'bottom'
  | 'bottom-left'
  | 'bottom-right'
  | 'left'
  | 'right';

export interface TooltipProps {
  content: string;
  position?: SwkTooltipPosition;
  delay?: number;
  variant?: 'default' | 'primary' | 'danger';
  children: ReactNode;
  className?: string;
}

export function Tooltip({
  content,
  position = 'top',
  delay = 0,
  variant = 'default',
  children,
  className,
}: TooltipProps) {
  const tipId = useId();
  const [visible, setVisible] = useState(false);
  const [shiftX, setShiftX] = useState(0);
  const timerRef = useRef<number | null>(null);
  const tipRef = useRef<HTMLSpanElement>(null);

  const show = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (delay <= 0) {
      setVisible(true);
    } else {
      timerRef.current = window.setTimeout(() => setVisible(true), delay);
    }
  };

  const hide = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setVisible(false);
    setShiftX(0);
  };

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  // Clamp tooltip inside viewport/main content bounds so it never clips off-screen!
  useLayoutEffect(() => {
    if (!visible || !tipRef.current) return;
    const rect = tipRef.current.getBoundingClientRect();
    const minLeft = 12;
    const maxRight = window.innerWidth - 12;
    let dx = 0;
    if (rect.left < minLeft) dx = minLeft - rect.left;
    else if (rect.right > maxRight) dx = maxRight - rect.right;
    if (dx !== 0) setShiftX(Math.round(dx));
  }, [visible, position, content]);

  return (
    <span
      className={['swk-tooltip-anchor', className].filter(Boolean).join(' ')}
      aria-describedby={visible ? tipId : undefined}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {visible && (
        <span
          ref={tipRef}
          id={tipId}
          role="tooltip"
          className={[
            'swk-tooltip',
            `swk-tooltip--${position}`,
            `swk-tooltip--${variant}`,
          ].join(' ')}
          style={shiftX !== 0 ? { marginLeft: `${shiftX}px` } : undefined}
        >
          {content}
        </span>
      )}
    </span>
  );
}

// 7. Overlay
export interface OverlayProps {
  variant?: 'default' | 'primary' | 'dark';
  position?: 'bottom' | 'top' | 'center' | 'cover';
  children: ReactNode;
  className?: string;
}

export function Overlay({
  variant = 'dark',
  position = 'bottom',
  children,
  className,
}: OverlayProps) {
  return (
    <div
      className={[
        'swk-overlay',
        `swk-overlay--${variant}`,
        `swk-overlay--${position}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}

// 8. Lightbox
export interface LightboxSlide {
  id: string;
  title: string;
  caption: string;
  accent: string;
  icon: SwkIconName;
}

export interface LightboxProps {
  slides: LightboxSlide[];
  openIndex: number | null;
  onChangeIndex: (index: number | null) => void;
}

export function Lightbox({ slides, openIndex, onChangeIndex }: LightboxProps) {
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChangeIndex(null);
      if (e.key === 'ArrowRight') onChangeIndex((openIndex + 1) % slides.length);
      if (e.key === 'ArrowLeft') onChangeIndex((openIndex - 1 + slides.length) % slides.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, slides.length, onChangeIndex]);

  if (openIndex === null) return null;
  const current = slides[openIndex];

  return (
    <div
      className="swk-lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={() => onChangeIndex(null)}
    >
      <div className="swk-lightbox" onClick={(e) => e.stopPropagation()}>
        <header className="swk-lightbox__bar">
          <span className="swk-lightbox__counter">
            {openIndex + 1} / {slides.length} · {current.title}
          </span>
          <Close onClick={() => onChangeIndex(null)} />
        </header>
        <div className="swk-lightbox__stage" style={{ borderColor: current.accent }}>
          <Slidenav
            direction="prev"
            size="large"
            onClick={() => onChangeIndex((openIndex - 1 + slides.length) % slides.length)}
          />
          <div className="swk-lightbox__visual">
            <Icon name={current.icon} size={56} color={current.accent} />
            <h3>{current.title}</h3>
            <p>{current.caption}</p>
          </div>
          <Slidenav
            direction="next"
            size="large"
            onClick={() => onChangeIndex((openIndex + 1) % slides.length)}
          />
        </div>
      </div>
    </div>
  );
}
