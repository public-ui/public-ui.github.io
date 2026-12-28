---
title: Swizzling
description: Swizzling makes it possible to meet more complex requirements for the components.
---

import { KolLink } from '@public-ui/react-v19';

## Motivation

Numerous, sometimes complex requirements for components of design systems or component libraries would not have to be considered over and over again if there were small, easily reusable basic components that already covered these requirements.

## Definition

We define swizzling as the possibility of either modifying an existing component from the outside or replacing its internal construction. Both contribute to a high degree of reusability.

## Variants

### Wrapping

The simplest way to adapt a KoliBri component to your own needs is wrapping. You build your own component around the KoliBri component (decorator pattern) and customize it on the outside.

### Overwriting

Another variant of swizzling is overwriting the internal construction of the component. With web components, this is often done using slots. In KoliBri, we have introduced the <KolLink _label="expert slots" _href="expert-slot" /> for this purpose.
