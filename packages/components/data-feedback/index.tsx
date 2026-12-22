import { useEffect, useState, type ReactNode } from 'react';
import { Close } from '../actions';
import { Icon, type SwkIconName } from '../icons';

// 1. Alert
export interface AlertProps {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  title?: string;
  icon?: SwkIconName;
  closable?: boolean;
  onClose?: () => void;
  children: ReactNode;
  className?: string;
}

const ALERT_DEFAULT_ICONS: Record<NonNullable<AlertProps['variant']>, SwkIconName> = {
  default: 'info',
  primary: 'terminal',
  success: 'check_circle',
  warning: 'warning',
  danger: 'error',
};

export function Alert({
  variant = 'default',
  title,
  icon,
  closable = false,
  onClose,
  children,
  className,
}: AlertProps) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div
      role="alert"
      className={['swk-alert', `swk-alert--${variant}`, className].filter(Boolean).join(' ')}
    >
      <Icon name={icon ?? ALERT_DEFAULT_ICONS[variant]} size={18} className="swk-alert__icon" />
      <div className="swk-alert__content">
        {title && <div className="swk-alert__title">{title}</div>}
        <div className="swk-alert__body">{children}</div>
      </div>
      {closable && (
        <Close
          size="small"
          onClick={() => {
            setDismissed(true);
            onClose?.();
          }}
        />
      )}
    </div>
  );
}

// 2. Badge (SS14 Chamfered / Square / Pill + Sizes + Outline + Optional Icon)
export interface BadgeProps {
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'highlight';
  shape?: 'chamfer' | 'square' | 'pill';
  size?: 'small' | 'medium' | 'large';
  outline?: boolean;
  icon?: SwkIconName;
  children: ReactNode;
  className?: string;
}

export function Badge({
  variant = 'primary',
  shape = 'chamfer',
  size = 'medium',
  outline = false,
  icon,
  children,
  className,
}: BadgeProps) {
  const iconPx = size === 'small' ? 11 : size === 'large' ? 14 : 12;
  return (
    <span
      className={[
        'swk-badge',
        `swk-badge--${variant}`,
        `swk-badge--shape-${shape}`,
        `swk-badge--${size}`,
        outline && 'swk-badge--outline',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {icon && <Icon name={icon} size={iconPx} />}
      <span>{children}</span>
    </span>
  );
}

// 3. Label (SS14 semantic status tag with Square & Chamfer variants)
export interface LabelProps {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'highlight';
  shape?: 'square' | 'chamfer';
  size?: 'small' | 'medium';
  icon?: SwkIconName;
  children: ReactNode;
  className?: string;
}

export function Label({
  variant = 'default',
  shape = 'square',
  size = 'medium',
  icon,
  children,
  className,
}: LabelProps) {
  return (
    <span
      className={[
        'swk-label',
        `swk-label--${variant}`,
        `swk-label--shape-${shape}`,
        `swk-label--${size}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {icon && <Icon name={icon} size={size === 'small' ? 12 : 13} />}
      <span>{children}</span>
    </span>
  );
}

// 4. Notification (interactive toast item + stack container)
export interface NotificationItem {
  id: string;
  title?: string;
  message: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
}

export interface NotificationStackProps {
  items: NotificationItem[];
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-center' | 'inline';
  onDismiss: (id: string) => void;
  className?: string;
}

export function NotificationStack({
  items,
  position = 'inline',
  onDismiss,
  className,
}: NotificationStackProps) {
  if (items.length === 0) return null;

  return (
    <div
      className={['swk-notify-stack', `swk-notify-stack--${position}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      {items.map((item) => {
        const variant = item.variant ?? 'default';
        return (
          <div key={item.id} className={`swk-notify swk-notify--${variant}`} role="status">
            <Icon name={ALERT_DEFAULT_ICONS[variant]} size={17} className="swk-notify__icon" />
            <div className="swk-notify__body">
              {item.title && <div className="swk-notify__title">{item.title}</div>}
              <div className="swk-notify__msg">{item.message}</div>
            </div>
            <Close size="small" onClick={() => onDismiss(item.id)} />
          </div>
        );
      })}
    </div>
  );
}

// 5. Placeholder
export interface PlaceholderProps {
  icon?: SwkIconName;
  title?: string;
  description?: string;
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function Placeholder({
  icon = 'layers',
  title,
  description,
  action,
  children,
  className,
}: PlaceholderProps) {
  return (
    <div className={['swk-placeholder', className].filter(Boolean).join(' ')}>
      {icon && <Icon name={icon} size={24} className="swk-placeholder__icon" />}
      {title && <div className="swk-placeholder__title">{title}</div>}
      {description && <div className="swk-placeholder__desc">{description}</div>}
      {children}
      {action && <div className="swk-placeholder__action">{action}</div>}
    </div>
  );
}

// 6. Progress
export interface ProgressProps {
  value: number;
  max?: number;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  size?: 'small' | 'medium' | 'large';
  shape?: 'chamfer' | 'square';
  label?: string;
  showValue?: boolean;
  className?: string;
}

export function Progress({
  value,
  max = 100,
  variant = 'primary',
  size = 'medium',
  shape = 'chamfer',
  label,
  showValue = false,
  className,
}: ProgressProps) {
  const pct = Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100));
  return (
    <div className={['swk-progress-wrap', className].filter(Boolean).join(' ')}>
      {(label || showValue) && (
        <div className="swk-progress-meta">
          <span>{label}</span>
          {showValue && <code>{Math.round(pct)}%</code>}
        </div>
      )}
      <div
        className={['swk-progress', `swk-progress--${size}`, `swk-progress--shape-${shape}`].join(' ')}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className={['swk-progress__bar', `swk-progress__bar--${variant}`].join(' ')}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// 7. Spinner
export interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
  label?: string;
  className?: string;
}

export function Spinner({ size = 'medium', label, className }: SpinnerProps) {
  return (
    <span className={['swk-spinner-wrap', className].filter(Boolean).join(' ')} role="status">
      <span className={['swk-spinner', `swk-spinner--${size}`].join(' ')} aria-hidden="true" />
      {label && <span className="swk-spinner__label">{label}</span>}
    </span>
  );
}

// 8. Countdown (real ticking countdown)
export interface CountdownProps {
  initialSeconds?: number;
  running?: boolean;
  showDays?: boolean;
  separator?: string;
  shape?: 'chamfer' | 'square';
  className?: string;
}

export function Countdown({
  initialSeconds = 9425,
  running = true,
  showDays = true,
  separator = ':',
  shape = 'chamfer',
  className,
}: CountdownProps) {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    setRemaining(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (!running || remaining <= 0) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, remaining]);

  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;
  const pad = (n: number) => String(n).padStart(2, '0');

  const blocks = [
    ...(showDays ? [{ value: pad(days), label: 'DAYS' }] : []),
    { value: pad(hours), label: 'HRS' },
    { value: pad(minutes), label: 'MIN' },
    { value: pad(seconds), label: 'SEC' },
  ];

  return (
    <div className={['swk-countdown', `swk-countdown--shape-${shape}`, className].filter(Boolean).join(' ')}>
      {blocks.map((b, idx) => (
        <div key={b.label} className="swk-countdown__item">
          <div className="swk-countdown__cell">
            <span className="swk-countdown__num">{b.value}</span>
            <span className="swk-countdown__unit">{b.label}</span>
          </div>
          {idx < blocks.length - 1 && <span className="swk-countdown__sep">{separator}</span>}
        </div>
      ))}
    </div>
  );
}

// 9. Table (dense TGUI/SS14 table with sorting & selection)
export interface TableColumn<T> {
  key: keyof T & string;
  header: string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  render?: (value: T[keyof T], row: T) => ReactNode;
}

export interface TableProps<T extends { id: string }> {
  columns: TableColumn<T>[];
  rows: T[];
  striped?: boolean;
  hover?: boolean;
  compact?: boolean;
  divider?: boolean;
  selectable?: boolean;
  selectedId?: string | null;
  onSelectRow?: (row: T) => void;
  className?: string;
}

export function Table<T extends { id: string }>({
  columns,
  rows,
  striped = true,
  hover = true,
  compact = false,
  divider = true,
  selectable = false,
  selectedId,
  onSelectRow,
  className,
}: TableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const sortedRows = sortKey
    ? [...rows].sort((a, b) => {
        const av = String(a[sortKey as keyof T] ?? '');
        const bv = String(b[sortKey as keyof T] ?? '');
        const cmp = av.localeCompare(bv, undefined, { numeric: true });
        return sortDir === 'asc' ? cmp : -cmp;
      })
    : rows;

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return (
    <div className={['swk-table-wrap', className].filter(Boolean).join(' ')}>
      <table
        className={[
          'swk-table',
          striped && 'swk-table--striped',
          hover && 'swk-table--hover',
          compact && 'swk-table--compact',
          !divider && 'swk-table--no-divider',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ textAlign: col.align ?? 'left' }}
                className={col.sortable ? 'is-sortable' : undefined}
                onClick={col.sortable ? () => handleSort(col.key) : undefined}
              >
                <span className="swk-table__th-inner">
                  <span>{col.header}</span>
                  {col.sortable && (
                    <Icon
                      name={
                        sortKey === col.key
                          ? sortDir === 'asc'
                            ? 'arrow_upward'
                            : 'arrow_downward'
                          : 'expand_more'
                      }
                      size={14}
                      className="swk-table__sort-icon"
                    />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((row) => (
            <tr
              key={row.id}
              className={[
                selectable && 'is-selectable',
                selectedId === row.id && 'is-selected',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={selectable ? () => onSelectRow?.(row) : undefined}
            >
              {columns.map((col) => (
                <td key={col.key} style={{ textAlign: col.align ?? 'left' }}>
                  {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 10. Accordion (UIkit single / multiple / collapsible: false + default & separated styles)
export interface AccordionItem {
  id: string;
  title: string;
  meta?: string;
  icon?: SwkIconName;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  multiple?: boolean;
  collapsible?: boolean;
  variant?: 'default' | 'separated';
  defaultOpenIds?: string[];
  className?: string;
}

export function Accordion({
  items,
  multiple = false,
  collapsible = true,
  variant = 'default',
  defaultOpenIds = [],
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    !collapsible && defaultOpenIds.length === 0 && items[0] ? [items[0].id] : defaultOpenIds
  );

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        if (!collapsible && prev.length === 1) return prev;
        return prev.filter((x) => x !== id);
      }
      if (multiple) {
        return [...prev, id];
      }
      return [id];
    });
  };

  return (
    <div className={['swk-accordion', `swk-accordion--${variant}`, className].filter(Boolean).join(' ')}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className={['swk-accordion__item', isOpen && 'is-open'].filter(Boolean).join(' ')}>
            <button
              type="button"
              className="swk-accordion__trigger"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
            >
              <span className="swk-accordion__left">
                {item.icon && <Icon name={item.icon} size={16} className="swk-accordion__icon" />}
                <span className="swk-accordion__title">{item.title}</span>
              </span>
              <span className="swk-accordion__right">
                {item.meta && <span className="swk-accordion__meta">{item.meta}</span>}
                <Icon
                  name="expand_more"
                  size={17}
                  className={['swk-accordion__chevron', isOpen && 'is-open'].filter(Boolean).join(' ')}
                />
              </span>
            </button>
            {isOpen && <div className="swk-accordion__panel">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}

// 11. Filter (interactive category filter + sort)
export interface FilterItem {
  id: string;
  title: string;
  category: string;
  meta?: string;
  priority?: number;
}

export interface FilterProps {
  items: FilterItem[];
  categories: string[];
  className?: string;
}

export function Filter({ items, categories, className }: FilterProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'name' | 'priority'>('name');

  const visible = items
    .filter((it) => activeCategory === 'All' || it.category === activeCategory)
    .sort((a, b) =>
      sortBy === 'priority'
        ? (b.priority ?? 0) - (a.priority ?? 0)
        : a.title.localeCompare(b.title)
    );

  return (
    <div className={['swk-filter', className].filter(Boolean).join(' ')}>
      <div className="swk-filter__bar">
        <div className="swk-filter__tags">
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              className={['swk-filter__tag', activeCategory === cat && 'is-active']
                .filter(Boolean)
                .join(' ')}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="swk-filter__sort">
          <button
            type="button"
            className={['swk-filter__tag', sortBy === 'name' && 'is-active'].filter(Boolean).join(' ')}
            onClick={() => setSortBy('name')}
          >
            Sort: Name
          </button>
          <button
            type="button"
            className={['swk-filter__tag', sortBy === 'priority' && 'is-active'].filter(Boolean).join(' ')}
            onClick={() => setSortBy('priority')}
          >
            Sort: Priority
          </button>
        </div>
      </div>

      <div className="swk-filter__grid">
        {visible.map((item) => (
          <div key={item.id} className="swk-filter__card">
            <div className="swk-filter__card-head">
              <strong>{item.title}</strong>
              <Label variant="primary">{item.category}</Label>
            </div>
            {item.meta && <div className="swk-filter__card-meta">{item.meta}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

// 12. Sortable (real HTML5 drag-and-drop + keyboard move buttons)
export interface SortableItem {
  id: string;
  label: string;
  meta?: string;
}

export interface SortableProps {
  items: SortableItem[];
  onChange?: (next: SortableItem[]) => void;
  className?: string;
}

export function Sortable({ items: initialItems, onChange, className }: SortableProps) {
  const [list, setList] = useState<SortableItem[]>(initialItems);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const reorder = (from: number, to: number) => {
    if (from === to || to < 0 || to >= list.length) return;
    const next = [...list];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setList(next);
    onChange?.(next);
  };

  return (
    <div className={['swk-sortable', className].filter(Boolean).join(' ')}>
      {list.map((item, idx) => (
        <div
          key={item.id}
          draggable
          onDragStart={() => setDragIndex(idx)}
          onDragOver={(e) => {
            e.preventDefault();
            setOverIndex(idx);
          }}
          onDrop={(e) => {
            e.preventDefault();
            if (dragIndex !== null) reorder(dragIndex, idx);
            setDragIndex(null);
            setOverIndex(null);
          }}
          onDragEnd={() => {
            setDragIndex(null);
            setOverIndex(null);
          }}
          className={[
            'swk-sortable__item',
            dragIndex === idx && 'is-dragging',
            overIndex === idx && dragIndex !== idx && 'is-over',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <span className="swk-sortable__handle" aria-hidden="true">
            <Icon name="drag_indicator" size={16} />
          </span>
          <span className="swk-sortable__index">#{idx + 1}</span>
          <span className="swk-sortable__label">{item.label}</span>
          {item.meta && <span className="swk-sortable__meta">{item.meta}</span>}
          <span className="swk-sortable__controls">
            <button
              type="button"
              className="swk-sortable__move"
              disabled={idx === 0}
              aria-label="Move up"
              onClick={() => reorder(idx, idx - 1)}
            >
              <Icon name="arrow_upward" size={14} />
            </button>
            <button
              type="button"
              className="swk-sortable__move"
              disabled={idx === list.length - 1}
              aria-label="Move down"
              onClick={() => reorder(idx, idx + 1)}
            >
              <Icon name="arrow_downward" size={14} />
            </button>
          </span>
        </div>
      ))}
    </div>
  );
}
