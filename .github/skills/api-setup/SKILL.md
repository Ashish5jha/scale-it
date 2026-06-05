---
name: api-setup
description: "Use when: setting up API integrations, creating data fetching utilities, or configuring API clients for your Astro project"
---

# API Setup Skill

Set up API integrations and data fetching patterns in your Astro project.

## What it does

Helps you:
- Create typed API clients
- Set up error handling patterns
- Configure environment variables
- Create reusable fetch utilities
- Handle authentication

## How to use

Ask Copilot to:
- "Create an API client for [service name]"
- "Set up environment variables for API endpoints"
- "Create a typed fetch utility"
- "Add error handling to API calls"

## Pattern

```typescript
// src/utils/api.ts

interface ApiConfig {
  baseUrl: string;
  timeout: number;
  headers?: Record<string, string>;
}

export function createApiClient(config: ApiConfig) {
  return {
    async get<T>(endpoint: string): Promise<T> {
      // Implementation
    },
    async post<T>(endpoint: string, data: unknown): Promise<T> {
      // Implementation
    },
  };
}
```

## Features

- ✓ Type-safe API calls
- ✓ Error handling
- ✓ Environment configuration
- ✓ Request/response typing
- ✓ Timeout handling
