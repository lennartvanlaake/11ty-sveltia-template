



### Assumptions

We are assuming that content, types, 11tydata.js and CMS config exists in accordance with collection.md.

### 3. Create the listing layout (if required)
If you need a page with access to all the collection items, create `_includes/layouts/<name>s.tsx`. Use `data.collecitons.<name>`
Example:

```tsx
export default function Pets(data: PageData) {
  return (
    <Base {...data} section="Pets">
      <h1>{data.title}</h1>
      <ul>
        {data.collections.pet.map((item) => (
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
