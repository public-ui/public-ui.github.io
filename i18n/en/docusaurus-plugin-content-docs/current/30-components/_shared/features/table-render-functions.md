The render function receives the cell element, the cell, the data record of the row and the displayed data records. If it returns a string, the string is written to the cell as text.

**Render functions – implementation variants:**

1. **String return value:**
```jsx
{
  render: (_el, cell) => `Index: ${cell.label}`,
}
```

2. **DOM manipulation with textContent:**
```jsx
{
  render: (el, cell) => {
    el.textContent = `Index: ${cell.label}`;
  },
}
```

3. **innerHTML (⚠️ sanitization required!):**
```jsx
{
  render: (el, cell) => {
    el.innerHTML = `<strong>${cell.label}</strong>`;
  },
}
```

4. **React components (with createReactRenderElement):**
```jsx
import { createReactRenderElement } from '@public-ui/react-v19';
{
  render: (el) => {
    getRoot(createReactRenderElement(el)).render(
      <div>
        <KolInputText _label="Input" />
        <KolButton _label="Save" />
      </div>,
    );
  },
}
```
