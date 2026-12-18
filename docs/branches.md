# Branch strategy

This repo has two branches:

| Branch | Purpose |
|---|---|
| `main` | Clean starting point without example content. Use this when building a new site from scratch. |
| `examples` | Full template with example content (posts, authors, recipes, Alpine demos). Switch here to see patterns in action. |

## Recovering examples

If you need a reference, switch to `examples` temporarily:

```sh
git switch examples
cat posts/hello-world.md  # read an example
git switch main           # switch back
```

You can copy specific examples using
```sh
git restore --source examples <filename>
```



