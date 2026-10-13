# ADR-005: Paletas de deficiencia de color (Okabe-Ito) como modos de usuario

**Estado**: aceptada

## Contexto

NT4H comunica mucho estado por color: bando de cartas, daño/curación,
estado de conexión, previsión de la Horda. ~8% de los hombres y ~0.5%
de las mujeres tienen alguna deficiencia de visión del color
(protanopia, deuteranopia, tritanopia) — para ellas los pares
rojo/verde de la paleta base (`danger`/`success`, `gameDamage`/
`gameHealing`) son indistinguibles.

## Decisión

`apps/mobile/lib/theme.ts` define paletas completas `Colors` por
deficiencia que **re-mapean solo los semánticos**, dejando intactos
base neutra, texto y acento de marca:

- `PROTANOPIA`/`DEUTERANOPIA`: peligro→naranja `#e69f00`,
  éxito→azul cielo `#56b4e9`, aviso→amarillo `#f0e442`.
- `TRITANOPIA`: peligro→rojo-verdoso `#d55e00`, éxito→azul
  `#0072b2`, aviso→púrpura `#cc79a7`.
- `MONOCHROME`: todo lo semántico a escala de grises.
- `HIGH_CONTRAST`: variante separada, seleccionable de forma
  independiente (`highContrast`).

Los valores son de la paleta **Okabe-Ito** (2008), diseñada para ser
distinguible bajo las tres deficiencias. El remapeo es coherente en
toda la superficie semántica (`danger`, `textDanger`, `borderDanger`,
`gameDamage`, `connectionOffline`…) para que un mismo significado no
cambie de color entre pantallas. `resolveColors({ highContrast,
colorMode })` resuelve la paleta efectiva sin hooks.

Invariante estructural (independiente del modo): los estados
importantes combinan **color + icono/borde/texto** — el color nunca
es el único canal.

## Alternativas

- **Una sola paleta Okabe-Ito para todos**: descartada — sacrificaba
  la identidad visual (oro/rojo del juego) para el 92% de usuarios
  sin deficiencia.
- **Patrones/tramas sobre el mismo color**: útil como refuerzo (y ya
  se aplica en estados críticos con icono+texto), insuficiente como
  solución única en densidad de cartas.
- **Simulación estática en diseño**: verifica, no resuelve — el
  usuario necesita el modo en su dispositivo.

## Consecuencias

- Todo componente nuevo consume `tokens.*`/`colors.*` vía
  `useColors()` — un hex literal semántico rompe el remapeo para
  ese usuario (los literales de marca `#f1c40f` que quedan en
  componentes `.web.tsx` son deuda menor: el acento no se remapea).
- Añadir un color semántico exige definirlo en las 4 paletas de
  deficiencia + HIGH_CONTRAST + MONOCHROME, no solo en `colors`.
- Verificación visual manual por modo; los tests de componente
  heredan el tema por defecto.
