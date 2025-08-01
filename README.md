# Element plus manual chunks issue

## Overall

This is a issue repo.

Build and preview, you can find

```text
Uncaught ReferenceError: can't access lexical declaration 'XXXXXX' before initialization
```

in the console.

## How to fix

Delete `element: ["element-plus"]` or `vue: ["vue"]` in `vite.config.ts`.

It is hard to say, which one will be helpful in your repo.
