---
name: astro-components
description: "Use when: writing or modifying Astro components (.astro files), need guidance on Astro component structure and best practices"
applyTo: "**/*.astro"
---

# Astro Component Guidelines

## File Structure

When creating Astro components, follow this structure:

```astro
---
// 1. Imports at the top
import type { Props } from '../types';

// 2. Component Props definition
interface Props {
  title: string;
  items?: string[];
}

// 3. Get props
const { title, items = [] } = Astro.props;

// 4. Prepare data/logic
const processedItems = items.map(item => item.toLowerCase());
---

<!-- 5. HTML template -->
<div class="component">
  <h1>{title}</h1>
  {processedItems.map(item => <p>{item}</p>)}
</div>

<!-- 6. Styles (scoped to component) -->
<style>
  .component {
    padding: 1rem;
  }
</style>
```

## Best Practices

- **Keep frontmatter clean**: Move complex logic to utils
- **Use TypeScript**: Define Props interface for type safety
- **Scope styles**: Always use component scopes with `<style>` tags
- **Avoid client interactivity in pure .astro**: Use `client:*` directives only when needed
- **Document props**: Add JSDoc comments above Props interface
- **Use semantic HTML**: Write accessible markup

## Example Component

```astro
---
import type { BlogPost } from '../types';
import PostCard from './PostCard.astro';

interface Props {
  posts: BlogPost[];
  featured?: boolean;
}

const { posts, featured = false } = Astro.props;
const sortedPosts = posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
---

<div class="blog-list" data-featured={featured}>
  {sortedPosts.map(post => (
    <PostCard post={post} />
  ))}
</div>

<style>
  .blog-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
  }
</style>
```
