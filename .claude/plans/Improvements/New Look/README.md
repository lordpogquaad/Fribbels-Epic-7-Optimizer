# New look for the Optimizer (idea, 2027-01-01)

Status: **idea**. Nothing here is built, and no screen is restyled until Marcus has picked a look.

He asked for an app that feels modern, "with menu and theme and stuff", without replacing Electron.
The tap-through version of these screens is linked in project memory `new-look-mockups`. The hero,
gear and numbers on them are made up.

## What changes

| Today                                        | In the mockup                                                      |
| -------------------------------------------- | ------------------------------------------------------------------ |
| Windows title bar and menu above the page    | Both are part of the app and follow the theme                      |
| 13 tabs in one row                           | The same row in groups: searching, my collection, tools, the rest  |
| Hero, stats and eleven buttons in a column   | The hero, now against this build, and one big "Find builds" button |
| Search rules spread over the top of the page | Four boxes: Limits, Substats I want, Sets and main stats, Options  |
| Builds further down the page                 | Builds right under the rules, the picked build's gear below        |

## Pictures

- [Navy and gold](optimizer-navy-and-gold.png) (Claude's pick)
- [Slate](optimizer-slate.png), close to today's dark mode
- [Daylight](optimizer-daylight.png)

## Not drawn yet

These controls exist today and need a place before the real screen is built: the per-slot and per-set
priorities, the per-slot sliders with All %, Balance and Floor %, Substat Filter, Stat Floor, Force
Substat Filter, Must-Have Substat, Target Priority, the targets with Auto, "Rank cut by", the enhance
level, Quick Filter, Quick Cancel, and saving a priority by name.

## Themes to choose from

- Color packs: [Catppuccin](https://catppuccin.com/palette/) (Claude's pick),
  [Rosé Pine](https://rosepinetheme.com/palette/), [Dracula](https://draculatheme.com/),
  [Nord](https://www.nordtheme.com/)
- Full looks: [Web Awesome](https://webawesome.com/docs/themes/) (Claude's pick for the controls),
  [daisyUI](https://daisyui.com/docs/themes/) (needs Tailwind, whose reset clashes with `style.css`, so
  only its colors)
- Gear tables: the [AG Grid theme builder](https://www.ag-grid.com/theme-builder/), which goes with
  fix-list row `U9`

## Packages

All four are installed (2027-01-01). Only `electron-context-menu` is used so far, for the right-click menu. The free Web Awesome package holds three themes (default, awesome and shoelace); the others on its site are paid.

| Package                  | For                                    | License |
| ------------------------ | -------------------------------------- | ------- |
| `@awesome.me/webawesome` | Buttons, sliders, menus and dialogs    | MIT     |
| `electron-context-menu`  | A right-click menu with copy and paste | MIT     |
| `@fontsource/barlow`     | The font in the mockup, offline        | OFL 1.1 |
| `@formkit/auto-animate`  | Lists slide smoothly when they change  | MIT     |

AutoAnimate stays still while Windows has its animations off, as on this PC (2027-01-01); its
`disrespectUserMotionPreference` option overrides that.

A color pack needs no package: its colors are copied into the stylesheets. React kits (shadcn/ui,
Mantine, Blueprint) do not fit, because the page uses jQuery.

## Order

1. Title bar and menu, startup color, remembered window size and the right-click menu.
2. The Optimizer tab's layout.
3. The shared colors and the new controls, one tab at a time.
