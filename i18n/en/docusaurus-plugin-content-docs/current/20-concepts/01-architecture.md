# Architecture

## Developing and changing

Development uses `pnpm` as the package manager together with `lerna` as the monorepo manager.

### Installing everything

`pnpm i`

> Because some KoliBri packages are not publicly available, the `pnpm i` command and the `pnpm :publish` command must be run alternately until all packages have been placed in the local registry (verdaccio) once (`pnpm i` runs through completely).

Once everything is installed, the individual modules can be modified and built.

The modules `library` and `storybook` in particular can be started with `npm start` and viewed in the browser.

### Cleaning everything

`pnpm clean`

### Web component module

The web component module is located in the package directory (`packages/components`). After the general installation, the overview page of all components can be started with `npm start`. This page is also used to build or modify components.

`npm start`

## Modularization

The aim of modularization is to limit the technical scope of each module to its core task, which also simplifies maintenance and further development.

The core contains functionality that has proven helpful over time when implementing components and that could, in principle, be used in any web component library.

The schema, the components and the themes represent a specific component library. There could be several of these, building on each other like the layers of an onion from the inside (KoliBri) to the outside (see below).

This practice encourages new basic components to emerge from domain-specific projects. After their quality and compliance with the standard have been checked, they can be adopted into KoliBri through a process and shared with others.

### Simple

The following diagram shows the basic structure of a component library (UI-Lib):

```mermaid
  flowchart BT
    subgraph UI-Lib
      Themes .-> Components
      Themes --> Schema
      Components --> Schema
    end
    Schema --> Core
    App/Storybook .-> Components
    App/Storybook .-> FW-Adapter
    App/Storybook --> Themes
    FW-Adapter --> Components
```

| Module     | Explanation |
| ---------- | ----------- |
| Core       | The _Core_ module contains the overall architecture (generic types) and useful functionality (utils) for web components. |
| UI-Lib     | The component library module contains its schema as well as the components and theme(s) that belong to the schema. |
| Schema     | The _Schema_ module uses types to ensure that independently created themes are always compatible with the schema-specific components. <br/> **Note:** It may seem obvious to merge the _Schema_ and _Components_ modules for the sake of simplicity. However, since the _Themes_ (which would then depend on the _Components_ module) are helpful when implementing the components, this would lead to a technical dependency problem (loop). |
| Components | The _Components_ module contains the implementation of the web components. |
| App        | The app module represents a specific application implementation based on the component library (UI-Lib). |
| Storybook  | The Storybook module serves as documentation and as a showcase of examples for all stakeholders. |

### Advanced

The advanced diagram of the modularization shows how, thanks to the decoupling, increasingly specific component libraries can be lined up "like the layers of an onion" under one overall architecture.

```mermaid
  flowchart BT
    OtherCustomLibComponents -.-o CustomLibComponents
    subgraph CustomLib
      CustomLibThemes --> CustomLibSchema
      CustomLibThemes .-> CustomLibComponents
      CustomLibComponents --> CustomLibSchema
    end
    subgraph OtherCustomLib
      OtherCustomLibThemes .-> OtherCustomLibComponents
      OtherCustomLibThemes --> OtherCustomLibSchema
      OtherCustomLibComponents -->OtherCustomLibSchema
    end
    subgraph KoliBri
      KoliBriThemes .-> KoliBriComponents
      KoliBriThemes --> KoliBriSchema
      KoliBriComponents --> KoliBriSchema
    end
    subgraph Core
      Utils
      Types
    end
    CustomLibComponents -.-o KoliBriComponents
    KoliBriSchema --> Core
    CustomLibSchema --> Core
    OtherCustomLibSchema --> Core
    App/Storybook --> CustomLibThemes
    App/Storybook --> CustomLibComponents
    App/Storybook --> OtherCustomLibComponents
    App/Storybook --> OtherCustomLibThemes
    App/Storybook --> KoliBriComponents
    App/Storybook --> KoliBriThemes
```

## Design system / style guides (UX)

It is important to understand that the components within a component library (UI-Lib) share a uniform operating behavior, because they are implemented only once, specifically and in line with the requirements.

Within a component library, however, it is possible to create several themes (styles). For this purpose, the theme is defined for each specific component and later loaded in pairs with the components.

### Where is the design system / the style guide?

A theme stands for a specific combination of the components and a theme. It is exactly this combination that then represents a specific design system or a specific style guide.

```mermaid
  flowchart LR
    subgraph Design System / Styleguide
        direction LR
      Components --- Theme
    end
```

### Why?

The starting point of the explanation is the fact that HTML and CSS are already decoupled according to their specification.

Within a component library, the HTML is defined by the component implementation and the CSS by the style information.

**So why the modular separation?**

The ambition of the overall architecture and the associated quality criteria are aimed at semantically implementing, testing and approving the basic components only once.

The goal is the best possible structure (HTML) of the components, balancing minimalism and flexibility while fully complying with HTML semantics. This premise contributes to optimal compatibility with all devices and assistive technologies.

It clearly follows from this premise that not all the different aesthetic ideas and operating concepts from design systems and style guides can be implemented.

> **Note:** It is common for initial design systems and style guides to require later adjustments during implementation due to accessibility requirements, so that in the end they are very close to each other again in many points that were initially viewed critically.

Ultimately, the web components are displayed on users' devices by a technical implementation. For all the creativity involved, however, technology has its limits and gaps. Exploring and delimiting these as well, under all requirements, and finding solutions is particularly time-consuming.

**Ultimately, the aim is to standardize at least all complex basic components that pose an accessibility hurdle, while offering the best possible design flexibility.**
