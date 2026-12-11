**Konfigurierbare Optionen:**
- `multiple`: Mehrfache Auswahl über Checkboxen (Standard) oder mit `false` Einfachauswahl über Radiobuttons
- `label`: Funktion zur Generierung von Labels für jede Zeile
- `selectedKeys`: Aktuell ausgewählte Zeilenidentifizierer
- `disabledKeys`: Deaktivierte Zeilenidentifizierer
- `keyPropertyName`: Property-Name zur Identifikation von Zeilen (Standard: `id`)

Das von `label` erzeugte Label wird Screenreadern als Name des Auswahlfelds angesagt und erscheint als Tooltip. Bei Mehrfachauswahl enthält die Kopfzeile eine Checkbox, deren Label den Zustand beschreibt („Alle auswählen“, „Alle abwählen“ bzw. „Alle auswählen bei teilweiser Auswahl“); Zeilen aus `disabledKeys` werden dabei nicht verändert.
