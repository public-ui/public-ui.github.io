---
title: Scss
description: This page describes how Scss can be used to create KoliBri themes.
---

import { KolAlert, KolLink } from '@public-ui/react-v19';

# Scss

This article describes how Scss can be used to create KoliBri themes.

<KolAlert _label="Designer or Scss" _type="info" _variant="card">
  KoliBri also offers a [designer](/docs/concepts/styling/designer) for creating themes. Depending on personal preference, either Scss or the designer can be used.
</KolAlert><br/>

<KolAlert _label="CSS properties" _type="warning" _variant="card">
  CSS custom properties have a global effect and are not protected by the Shadow DOM. Use prefixed names and map internal values via SASS variables to avoid collisions with variables of the hosting page.
</KolAlert><br/>

Scss is an extension of CSS that makes it possible to use variables, functions, mixins and much more. Scss can be used to create KoliBri themes. For this purpose, the development team of the <KolLink _label="KERN" _href="https://gitlab.opencode.de/kern-designsystem/pattern-library" _target="_blank" /> project has written a build script that generates the corresponding KoliBri themes from Scss files.

## Background

In the [FAQ](/docs/faq), we described why we manage CSS in JavaScript. This means that simply including CSS in the surrounding page does not style the KoliBri components, because each component knows through JavaScript which CSS it should use. The CSS must therefore be packaged in JavaScript so that it can be loaded when the web component is executed.

## Creation

Creating a theme can be divided roughly into three steps:

- **First steps:** Create a prototype of a theme
- **Packaging:** Create and build a theme package
- **Optimization:** Load the theme package and modify it by patching

### Prototyping

As a first step, we recommend familiarizing yourself with how theming works. To do this, you can simply create and load a theme inline in a KoliBri project (e.g. an app) when registering the KoliBri components.

```tsx
import { register } from '@public-ui/components';
import { defineCustomElements } from '@public-ui/components/loader';
import { KoliBri } from '@public-ui/schema';

// ts-prune-ignore-next
export default (): void => {
	register(
		KoliBri.createTheme('my-theme-identifier', {
			'KOL-BUTTON': `button {
        background-color: #000;
        color: #fff;
        padding: .5em .75em;
      }`,
		}),
		defineCustomElements,
		{
			theme: {
				detect: 'fixed',
				name: 'my-theme-identifier',
			},
		}
	).catch(console.warn);
};
```

### Bundling

In the second step, create a standalone JavaScript project. Its structure and scripts can be taken from the KERN team's Scss approach. The project roughly has the following structure and can be extended with your own code:

```
/scripts/
  compileAll.js
  compileOne.js
  sassCompiler.js
/src/
  /themes/
    /my-theme/
      *.scss
/package.json
```

The `package.json` contains the following essential scripts:

```json
{
	"scripts": {
		"build": "unbuild",
		"compile": "node scripts/compileOne.js",
		"compile-all": "node scripts/compileAll.js",
		"compile-all-and-build": "npm run compile-all && npm run build",
		"prepack": "npm run compile-all-and-build"
	},
	"dependencies": {
		"sass": "1.62.1"
	},
	"devDependencies": {
		"@public-ui/components": "1.5.1",
		"@public-ui/schema": "1.5.1",
		"@types/node": "18.16.14",
		"typescript": "5.0.4",
		"unbuild": "1.1.2"
	},
	"peerDependencies": {
		"@public-ui/components": "1.5.1"
	}
}
```

A theme can be compiled using `npm pack`. The result is a JavaScript module that contains the theme. It can then be loaded in a KoliBri project via the register method.

### Patching

If you want to optimize the theme later, you can do so by patching. The theme package is loaded and the corresponding CSS rules are overwritten. Patching can take place in a KoliBri project.

```tsx
import { register, KoliBriDevHelper } from '@public-ui/components';
import { defineCustomElements } from '@public-ui/components/loader';
import { KoliBri } from '@public-ui/schema';

// ts-prune-ignore-next
export default (): void => {
	register(
		KoliBri.createTheme('my-theme-identifier', {
			'KOL-BUTTON': `button {
        background-color: #000;
        color: #fff;
        padding: .5em .75em;
      }`,
		}),
		defineCustomElements,
		{
			theme: {
				detect: 'fixed',
				name: 'my-theme-identifier',
			},
		}
	)
		.then(() => {
			KoliBriDevHelper.patchTheme('my-theme-identifier', {
				'KOL-BUTTON': `button {
          background-color: #fff;
          color: #000;
        }`,
			});
		})
		.catch(console.warn);
};
```

The changes identified this way can later be transferred back to the Scss files.

## Reference project

You can find more about the implementation of the Scss approach in the <KolLink _label="KERN Git repository" _href="https://gitlab.opencode.de/kern-designsystem/pattern-library/-/tree/main/packages/themes" _target="_blank" />.
