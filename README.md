<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/banner-light.svg">
    <img src="docs/assets/banner-dark.svg" alt="SPACE-WEB-KIT - Universal UI Kit" width="900">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/COMPONENTS-81-464966?style=flat-square&amp;labelColor=1e232f" alt="81 Components">
  <img src="https://img.shields.io/badge/MOTION-M3%20EXPRESSIVE-367a44?style=flat-square&amp;labelColor=1e232f" alt="Material Design 3 Expressive">
  <img src="https://img.shields.io/badge/STACK-REACT%2019%20%C2%B7%20TS%20%C2%B7%20SCSS-386073?style=flat-square&amp;labelColor=1e232f" alt="React 19 TypeScript SCSS">
  <img src="https://img.shields.io/badge/TARGET-S%26BOX%20RAZOR%20READY-a88b5e?style=flat-square&amp;labelColor=1e232f" alt="S&box Razor Ready">
  <a href="LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-464966?style=flat-square&amp;labelColor=1e232f" alt="License MIT"></a>
</p>

<p align="center">
  <b>Универсальный UI Kit и интерактивная документация в эстетике Space Station 14 и TGstation TGUI.</b><br>
  81 интерактивный компонент с анимациями Material Design 3 Expressive, дизайн-токенами и архитектурой, готовой к переносу на S&amp;box Razor Panels.
</p>

**SPACE-WEB-KIT** объединяет плотную терминальную эстетику SS14 (`45°` скошенные углы и тонкая `1px` обводка) и TGstation TGUI с функциональным покрытием UIkit. В комплекте идут живые превью с переключением геометрии (`SS14 Chamfer` / `TGUI Sharp`), трёх тем (`SS14 Navy`, `SS14 Cyan`, `Light`), ширины экрана, рубленые иконки Google Material Symbols Sharp и лаборатория пружинной физики M3 Expressive.

---

## Требования

- [Node.js](https://nodejs.org/) **20+**
- [pnpm](https://pnpm.io/) **9+**
- [Git](https://git-scm.com/)

## Гайд по запуску

```sh
git clone https://github.com/cryals/space-web-kit.git
cd space-web-kit
pnpm install
pnpm dev
```

После запуска документация откроется по адресу `http://localhost:5173`.

Дополнительные команды:

```sh
pnpm typecheck # Проверка типов TypeScript
pnpm build     # Проверка типов и production-сборка в dist/
pnpm preview   # Локальный предпросмотр собранного dist/
```

## Лицензия

Исходный код **SPACE-WEB-KIT** распространяется под лицензией **MIT** - подробности в файле [LICENSE](LICENSE).

## Лицензия ассетов

Проект не включает игровые текстуры или исходные ассеты Space Station 14 и TGstation. Сторонние шрифты и иконки используются на условиях своих лицензий:

- **Google Material Symbols Sharp** (`material-symbols`) - [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)
- **Inter** и **JetBrains Mono** (подключаются через Google Fonts) - [SIL Open Font License 1.1](https://openfontlicense.org/)
