# Alpine.js cheat sheet

Mini reference for common Alpine.js directives used in this repo.

## Directives

| Directive | What it does | Example |
|---|---|---|
| `x-data` | Declare a component's state | `x-data="{ open: false }"` |
| `x-on:click` | Run expression on click | `x-on:click="open = !open"` |
| `x-text` | Set element text content | `x-text="open ? '✕' : '☰'"` |
| `x-show` | Toggle visibility (display:none) | `x-show="open"` |
| `x-cloak` | Hide until Alpine initialises | Always pair with `x-show` |
| `x-bind` | Set an attribute dynamically | `x-bind:class="open ? 'active' : ''"` |
| `x-model` | Two-way bind an input value | `x-model="query"` |
| `x-init` | Run expression on init | `x-init="results = []"` |
| `x-for` | Loop over an array (inside `<template>`) | `<template x-for="item in items">` |

## Common patterns

### Toggle

```html
<div x-data="{ open: false }">
  <button x-on:click="open = !open">Toggle</button>
  <div x-show="open" x-cloak>Content</div>
</div>
```

### Conditional text

```html
<span x-text="open ? 'Hide' : 'Show'"></span>
```

### Dynamic class

```html
<ul x-bind:class="open ? 'nav-open' : ''">
```

### Two-way binding (input)

```html
<input x-model="query" type="search">
```

### Filtered list

```html
<ul>
  <template x-for="item in items.filter(i => i.name.includes(query))">
    <li x-text="item.name"></li>
  </template>
</ul>
```

## Notes

- Directives with dots in their name (`x-on:click.outside`) cannot be used as JSX attributes in this repo. Use `html()` from `jsx-async-runtime` to render them: `{html('<ul x-on:click.outside="open = false">')}`.
- Always use `x-cloak` with `x-show` and ensure `[x-cloak] { display: none !important; }` is in the CSS (already present in `site.css`).
- Alpine reads `x-data` from parent to child. Nested components can access parent state.