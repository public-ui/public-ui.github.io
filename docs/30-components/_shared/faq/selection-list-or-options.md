**Wann verwende ich eine Auswahlliste und wann Radio-Buttons oder Checkboxen?**  
Entscheidend ist, ob alle Optionen gleichzeitig sichtbar sein können. Sichtbare Optionen lassen sich ohne Öffnen einer Liste vergleichen und mit einem Klick auswählen. Das ist bei wenigen Optionen – höchstens etwa 5–7 – der Fall.

- [InputRadio](../../input-radio.mdx): für genau eine Option aus wenigen Optionen, z.&nbsp;B. Versandart.
- [InputCheckbox](../../input-checkbox.mdx): für mehrere unabhängig wählbare Optionen aus wenigen Optionen, je Option eine Checkbox, z.&nbsp;B. Benachrichtigungswege.
- [Select](../../select.mdx) oder [SingleSelect](../../single-select.mdx): wenn die Liste dafür zu lang ist oder wenig Platz zur Verfügung steht. Eine Mehrfachauswahl aus einer langen Liste ermöglicht nur der Select mit `_multiple`.