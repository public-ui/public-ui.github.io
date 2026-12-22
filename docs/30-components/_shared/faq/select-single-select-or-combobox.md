**Wann verwende ich Select, SingleSelect oder Combobox?**  
Entscheidend ist, ob der Wert aus einer festen Liste stammen muss oder frei eingegeben werden darf. Danach richtet sich die Wahl nach der Länge der Liste und danach, ob mehrere Optionen ausgewählt werden sollen.

- [Select](../../select.mdx): für die Auswahl aus einer überschaubaren, festen Liste – auch mit Mehrfachauswahl oder Optionsgruppen, z.&nbsp;B. Bundesland oder Bearbeitungsstatus.
- [SingleSelect](../../single-select.mdx): für genau eine Option aus einer umfangreichen, festen Liste, die Nutzende per Texteingabe filtern, z.&nbsp;B. Staatsangehörigkeit.
- [Combobox](../../combobox.mdx): wenn Nutzende einen eigenen Wert eingeben dürfen und die Vorschläge nur eine Hilfe sind, z.&nbsp;B. Berufsbezeichnung.

| Kriterium                   | Select | SingleSelect | Combobox         |
| --------------------------- | ------ | ------------ | ---------------- |
| Freie Eingabe als Wert      | nein   | nein         | ja               |
| Filtern per Texteingabe     | nein   | ja           | ja               |
| Mehrfachauswahl             | ja     | nein         | nein             |
| Optionsgruppen              | ja     | nein         | nein             |
| Optionen mit Label und Wert | ja     | ja           | nein (nur Texte) |

Der Select basiert auf dem nativen Auswahlfeld des Browsers; auf Mobilgeräten öffnet sich daher die Auswahl des Betriebssystems. SingleSelect und Combobox zeigen auf allen Geräten eine eigene Liste unterhalb des Eingabefelds.