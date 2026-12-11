Mittels `_ariaLabelledby` kann die Tabelle barrierefrei über ein externes Element (z.&nbsp;B. einer vorangestellten Überschrift) beschriftet werden. Das Attribut `_label` sollte dennoch gesetzt werden, da es als Fallback dient, falls die externe Referenz nicht aufgelöst werden kann.

Die Beschriftung über das externe Element werten Desktop-Screenreader (NVDA, JAWS mit Chrome oder Firefox) aus, VoiceOver und TalkBack dagegen nicht. Ist das externe Element gefunden, entfällt die interne Beschriftung der Tabelle.
