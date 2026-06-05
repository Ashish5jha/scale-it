---
name: typescript-code
description: "Use when: writing TypeScript utilities, functions, or logic files, need guidance on code style and type safety"
applyTo: "src/**/*.ts,src/**/*.tsx"
---

# TypeScript Code Guidelines

## Type Definitions

Always define types explicitly:

```typescript
// ✓ Good
interface User {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
}

// ✓ Good - for functions
type Callback = (data: string) => void;

// ✗ Avoid
const user: any = {};
```

## Function Organization

```typescript
/**
 * Fetches user data from the API
 * @param userId - The user ID to fetch
 * @returns The user object or null if not found
 */
export async function fetchUser(userId: string): Promise<User | null> {
  try {
    const response = await fetch(`/api/users/${userId}`);
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch user:', error);
    return null;
  }
}
```

## Import Organization

1. External libraries first
2. Internal utilities/types
3. Relative imports last

```typescript
import type { ReactNode } from 'react';
import { useState } from 'react';

import type { User } from '../types';
import { formatDate } from '../utils/date';

import './Button.css';
```

## Naming Conventions

- **Functions**: camelCase, verb-based (`fetchData`, `handleClick`, `validateEmail`)
- **Constants**: UPPERCASE_SNAKE_CASE
- **Types/Interfaces**: PascalCase
- **Private functions**: Prefix with `_` or use `private` keyword

## Error Handling

```typescript
// ✓ Good - specific error handling
try {
  const data = await fetchData();
} catch (error) {
  if (error instanceof NetworkError) {
    console.error('Network issue:', error.message);
  } else if (error instanceof ValidationError) {
    console.error('Validation failed:', error.message);
  } else {
    console.error('Unexpected error:', error);
  }
}
```
