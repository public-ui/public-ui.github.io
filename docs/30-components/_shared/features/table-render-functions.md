Die Render-Funktion erhält das Zellelement, die Zelle, den Datensatz der Zeile und die angezeigten Datensätze. Gibt sie einen String zurück, wird er als Text in die Zelle geschrieben.

**Render-Funktionen – Implementierungsvarianten:**

1. **String-Rückgabewert:**
```jsx
{
  render: (_el, cell) => `Index: ${cell.label}`,
}
```

2. **DOM-Manipulation mit textContent:**
```jsx
{
  render: (el, cell) => {
    el.textContent = `Index: ${cell.label}`;
  },
}
```

3. **innerHTML (⚠️ Sanitization erforderlich!):**
```jsx
{
  render: (el, cell) => {
    el.innerHTML = `<strong>${cell.label}</strong>`;
  },
}
```

4. **React-Komponenten (mit createReactRenderElement):**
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
