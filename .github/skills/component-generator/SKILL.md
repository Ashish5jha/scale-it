---
name: component-generator
description: "Use when: need to quickly generate a new Astro component with boilerplate structure, proper types, and styling"
---

# Component Generator Skill

Generate new Astro components quickly with proper structure and best practices.

## What it does

Creates a new Astro component with:
- TypeScript props interface
- Proper component structure
- Scoped styling
- JSDoc documentation
- File organization

## How to use

Ask Copilot to:
- "Generate a new Card component in Astro"
- "Create a Hero section component"
- "Build a responsive Navigation component"

## Template

The generator will create:

```astro
---
// Component name: [YourComponent]
// Location: src/components/[YourComponent].astro

import type { Props } from '../types';

interface Props {
  // Define your props here
}

const { } = Astro.props;
---

<div class="component">
  {/* Component content */}
</div>

<style>
  .component {
    /* Add styles */
  }
</style>
```

## Features

- ✓ Automatic type definitions
- ✓ Semantic HTML structure
- ✓ Responsive design ready
- ✓ Accessibility considerations
- ✓ Comments and documentation
