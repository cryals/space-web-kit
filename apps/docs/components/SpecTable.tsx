import type { ComponentSpec } from '@swk/design-system';
import { useLocale } from '../i18n';
import { CodeBlock } from './CodeBlock';

interface SpecTableProps {
  spec: ComponentSpec;
}

export function SpecTable({ spec }: SpecTableProps) {
  const { tr } = useLocale();

  return (
    <div className="docs-spec">
      <section className="docs-section">
        <h2 className="docs-h2">{tr('API: Свойства', 'API: Properties')}</h2>
        <div className="docs-table-wrap">
          <table className="docs-table">
            <thead>
              <tr>
                <th>{tr('Свойство', 'Property')}</th>
                <th>{tr('Тип', 'Type')}</th>
                <th>{tr('По умолчанию', 'Default')}</th>
                <th>{tr('Параметр S&box', 'S&box Param')}</th>
                <th>{tr('Описание', 'Description')}</th>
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
                    <code className="docs-inline-code">{prop.sboxParamType ?? '-'}</code>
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
          <h2 className="docs-h2">{tr('События', 'Events')}</h2>
          <div className="docs-table-wrap">
            <table className="docs-table">
              <thead>
                <tr>
                  <th>{tr('Событие', 'Event')}</th>
                  <th>{tr('Аргументы', 'Payload')}</th>
                  <th>{tr('Колбэк S&box', 'S&box Callback')}</th>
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
                      <code className="docs-inline-code">{ev.sboxCallback ?? '-'}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="docs-section">
          <h2 className="docs-h2">{tr('Размеры', 'Sizes')}</h2>
          <div className="docs-table-wrap">
            <table className="docs-table">
              <thead>
                <tr>
                  <th>{tr('Размер', 'Size')}</th>
                  <th>{tr('Высота', 'Height')}</th>
                  <th>{tr('Отступ X', 'Padding X')}</th>
                  <th>{tr('Шрифт', 'Font')}</th>
                  <th>{tr('Иконка', 'Icon')}</th>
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
          <h2 className="docs-h2">{tr('Состояния', 'States')}</h2>
          <div className="docs-table-wrap">
            <table className="docs-table">
              <thead>
                <tr>
                  <th>{tr('Состояние', 'State')}</th>
                  <th>{tr('CSS-хук', 'CSS Hook')}</th>
                  <th>{tr('Описание', 'Description')}</th>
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
          <h2 className="docs-h2">{tr('Варианты', 'Variants')}</h2>
          <div className="docs-table-wrap">
            <table className="docs-table">
              <thead>
                <tr>
                  <th>{tr('Вариант', 'Variant')}</th>
                  <th>{tr('Назначение', 'Intent')}</th>
                  <th>{tr('Описание', 'Description')}</th>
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
        <h2 className="docs-h2">
          {tr('Правила раскладки и дизайн-токены', 'Layout Rules & Design Tokens')}
        </h2>
        <div className="docs-two-col">
          <div className="docs-panel">
            <h3 className="docs-h3">{tr('Правила раскладки', 'Layout Rules')}</h3>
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
                  <th>{tr('Дизайн-токен', 'Design Token')}</th>
                  <th>{tr('Назначение', 'Purpose')}</th>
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
          <h2 className="docs-h2">
            {tr(
              'Слой C: Спецификация S&box Razor Panel',
              'Layer C: Future S&box Razor Panel Specification'
            )}
          </h2>
          <span className="docs-pill docs-pill--info">
            {tr('Спецификация · Blueprint', 'Blueprint Only · Not Implemented Yet')}
          </span>
        </div>
        <div className="docs-sbox-meta">
          <div className="docs-kv">
            <span>{tr('Razor-компонент', 'Razor Component')}</span>
            <code>{spec.sbox.razorClassName}.razor</code>
          </div>
          <div className="docs-kv">
            <span>{tr('Файл стилей', 'Stylesheet')}</span>
            <code>{spec.sbox.stylesheetFile}</code>
          </div>
          <div className="docs-kv">
            <span>{tr('Базовый класс', 'Base Class')}</span>
            <code>{spec.sbox.basePanel}</code>
          </div>
        </div>
        <div className="docs-two-col">
          <div className="docs-panel">
            <h3 className="docs-h3">
              {tr('Переносимость раскладки и стилей', 'Layout & Styling Portability')}
            </h3>
            <ul className="docs-list">
              {[...spec.sbox.layoutNotes, ...spec.sbox.stylingNotes].map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
          <div className="docs-panel">
            <h3 className="docs-h3">{tr('Совместимость рантайма', 'Runtime Compatibility')}</h3>
            <ul className="docs-list">
              {spec.sbox.compatibilityNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="docs-spacer-sm" />
        <CodeBlock
          code={spec.sbox.pseudocodeRazor}
          language={tr('razor (шаблон S&box)', 'razor (S&box blueprint)')}
        />
      </section>
    </div>
  );
}
