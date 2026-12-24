**Wann verwende ich Button, Link, ButtonLink oder LinkButton?**  
Die Wahl richtet sich nach der Funktion, nicht nach dem Erscheinungsbild: Führt das Element zu einer anderen Seite, Ansicht oder Ressource, ist es ein Link; löst es eine Aktion auf der aktuellen Seite aus, ist es ein Button. Das Erscheinungsbild wählen Sie davon unabhängig.

- [Button](../../button.mdx): für Aktionen, z.&nbsp;B. Speichern, Absenden, Löschen oder einen Dialog öffnen. Über die Varianten gewichten Sie mehrere Aktionen gegeneinander.
- [Link](../../link.mdx): für Navigation, z.&nbsp;B. zu einer anderen Seite, einem Abschnitt, einer externen Website oder einem Download – typischerweise im Fließtext oder in Linklisten.
- [LinkButton](../../link-button.mdx): für Navigation, die als Schaltfläche hervorgehoben werden soll, z.&nbsp;B. „Antrag starten“ als Einstieg in ein Formular oder „Zurück zur Übersicht“.
- [ButtonLink](../../button-link.mdx): für Aktionen, die unauffällig wie ein Link wirken sollen, z.&nbsp;B. „Details einblenden“ im Fließtext oder „Bearbeiten“ in einer Tabellenzeile.

Zusammengefasst:

|                | sieht aus wie ein Button | sieht aus wie ein Link |
| -------------- | ------------------------ | ---------------------- |
| **Aktion**     | Button                   | ButtonLink             |
| **Navigation** | LinkButton               | Link                   |

Screenreader und Tastatur richten sich nach der Funktion, nicht nach dem Aussehen: Nur Links erscheinen in der Linkliste eines Screenreaders, und nur Buttons lassen sich auch mit `Space` auslösen.
