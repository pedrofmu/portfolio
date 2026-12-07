---
title: "How to use ref and useImperativeHandle to expose methods to a parent component in React"
seoTitle: "React useImperativeHandle: expose methods"
description: "Expose child component methods to a parent in React with useRef, forwardRef and useImperativeHandle, with a real example: a table of selectable parts."
date: "2026-02-12"
lang: "en"
slug: "react-useimperativehandle-expose-methods"
type: "articulo"
tags: ["React", "TypeScript", "Hooks"]
originalUrl: "https://medium.com/@pedrofm/how-to-use-ref-and-useimperativehandle-to-expose-methods-to-a-parent-component-in-react-3600e8a7804c"
cover: "/assets/blog/react-useimperativehandle-expose-methods/1.webp"
coverAlt: "Title card: expose child component functions to parents in React using useRef and useImperativeHandle, with a code snippet"
translations: {}
---

There’s a React pattern I don’t use every day (and for good reason), but when it fits… it saves you a lot of headaches: **exposing child component methods to the parent**.

I ran into this while building a screen with a table of selectable items, something like:

![Table with a Part column listing parts 5, 7, 1, 9 and 2, each with a checkbox; parts 5 and 1 are checked](/assets/blog/react-useimperativehandle-expose-methods/2.webp)

## The problem

The flow was:

-   The **child component** renders a list/table of selectable “parts”.
-   The **parent component** controls an external event (for example, a QR scan).
-   When a QR is scanned, the parent should be able to **select/deselect** certain items inside the child.

My first idea was the classic approach: **lift the state up** to the parent and control everything from there.

But here was the catch:

-   The items were coming from an API.
-   The child already owned its query and internal logic.

If I moved the state to the parent, I’d either:

-   rewrite a chunk of the child’s logic, or
-   perform the same query twice (even with caching, it’s not a great solution).

So I chose a more direct approach: **keep the state where it makes sense (in the child)** and let the parent trigger specific actions.

That’s where useImperativeHandle comes in.

## The idea behind useImperativeHandle

Before getting to useImperativeHandle, it helps to understand useRef:

-   useRef lets you store a mutable value in ref.current
-   **without causing a re-render** when it changes.

The interesting part: useImperativeHandle lets a child component **define what it exposes** when the parent references it via a ref.

## Minimal example

### Child (exposes methods with useImperativeHandle)

```tsx
export type ChildHandle = {
  doSomething: () => void;
};
export const ChildComponent = forwardRef<ChildHandle>((props, ref) => {
  useImperativeHandle(ref, () => ({
    doSomething() {
      console.log("Called via ref");
    },
  }));
  return <div>Hello, I'm the child</div>;
});
```

### Parent (calls child methods)

```tsx
export function ParentComponent() {
  const ref = useRef<ChildHandle>(null);
  return (
    <>
      <button onClick={() => ref.current?.doSomething()}>
        Example button
      </button>
      <ChildComponent ref={ref} />
    </>
  );
}
```

Official docs: [https://react.dev/reference/react/useImperativeHandle](https://react.dev/reference/react/useImperativeHandle)

## How I used it to solve my case

In my case, the child had:

-   A set of parts (by id)
-   A selectedParts state as Map<partId, boolean>
-   And I wanted the parent to be able to call something like: **togglePartId(3)**

### The “handle” type (what the child exposes)

```tsx
export type PartsHandle = {
  togglePartId: (partId: number) => void;
};
```

### Child component (with forwardRef + useImperativeHandle)

```tsx
export type PartsHandle = {
  togglePartId: (partId: number) => void;
};
export const PartsSelector = forwardRef<PartsHandle>((props, ref) => {
  // 1) Available parts
  const parts = useMemo(() => {
    const initialParts = [
      { id: 1, label: "Part 1" },
      { id: 2, label: "Part 2" },
      { id: 3, label: "Part 3" },
      { id: 4, label: "Part 4" },
    ];
    return new Map(initialParts.map((p) => [p.id, p]));
  }, []);
  // 2) Selected: partId -> boolean
  const [selectedParts, setSelectedParts] = useState<Map<number, boolean>>(
    () => new Map()
  );
  const togglePartId = (partId: number) => {
    setSelectedParts((prev) => {
      const next = new Map(prev);
      const current = next.get(partId) ?? false;
      next.set(partId, !current);
      return next;
    });
  };
  // 3) Expose ONLY what the parent needs
  useImperativeHandle(ref, () => ({
    togglePartId,
  }));
  return (
    <div>
      {Array.from(parts.values()).map((part) => {
        const isSelected = selectedParts.get(part.id) ?? false;
        return (
          <button
            key={part.id}
            type="button"
            onClick={() => togglePartId(part.id)}
            style={{
              margin: 8,
              padding: 8,
              border: "1px solid #ccc",
              borderRadius: 6,
              fontWeight: isSelected ? "bold" : "normal",
            }}
          >
            {part.label} - {isSelected ? "ON" : "OFF"}
          </button>
        );
      })}
    </div>
  );
});
```

### Parent component (calling the method from the outside)

```tsx
export function ParentComponent() {
  const childRef = useRef<PartsHandle>(null);
  return (
    <div>
      <input
        type="number"
        placeholder="Type an id..."
        onChange={(e) => {
          const id = Number(e.target.value);
          if (!Number.isNaN(id)) childRef.current?.togglePartId(id);
        }}
      />
      <PartsSelector ref={childRef} />
    </div>
  );
}
```

In my real app, the onChange was the “external event” (QR scan). Same idea: when that event happens, the parent calls the child method.

## When to use (and when not to)

**Use it when:**

-   The parent needs to trigger specific actions in the child.
-   You don’t want (or can’t) lift all the state up.
-   It makes sense for the child to own the logic and state.

**Avoid it if:**

-   You’re using it to constantly sync state (lift state up or use a store instead).
-   You’re exposing too many methods (often a sign the design needs rethinking).

My personal rule: **if what you expose fits in 1–3 methods and feels like a “command” (toggle, reset, focus)**, it’s usually fine.

## Credits and closing

In the era of vibe coding I solved this using a **_Stack Overflow_** post so credit goes to the original author: [https://stackoverflow.com/questions/55456604/how-to-call-a-child-method-on-parent-events-with-react](https://stackoverflow.com/questions/55456604/how-to-call-a-child-method-on-parent-events-with-react)

If you’ve got questions or suggestions, feel free to reach out 🙂  
[contacto@pedrofm.dev](mailto:contacto@pedrofm.dev)
