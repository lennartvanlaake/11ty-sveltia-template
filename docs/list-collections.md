### Assumptions

We are assuming that content, types, 11tydata.js and CMS config exists in accordance with collection.md.

### 1. Create the listing layout
If you need a page with access to all the collection items, create `_includes/layouts/<name>s.tsx`. 
Use `data.collecitons.<name>` -> <name> should match 
  ``` tags: ["<name>"] ``` in `<name>/<name>.11tydata.js`:
 Example:

```tsx
export default function Pets(data: PageData) {
  return (
    <Base {...data} section="Pets">
      <h1>{data.title}</h1>
      <ul>
        {data.collections.pets.map((item) => (
          <li>
            <a href={item.url}>{item.data.name}</a>
            {item.data.species && ` — ${item.data.species}`}
          </li>
        ))}
      </ul>
    </Base>
  );
}
```


### 2. Add list-page 

If you created a listing layout, create `pages/<name>s.md`.

Example:
```md
---
title: Pets
description: All pets.
layout: layouts/pets.tsx
permalink: /pets/index.html
eleventyNavigation:
  key: pets
  title: Pets
  order: 5
---
```

