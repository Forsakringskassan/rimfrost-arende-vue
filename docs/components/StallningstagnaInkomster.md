---
title: Ställningstagna inkomster
status: WIP
layout: component
component: StallningstagnaInkomster
---

En modul för att visa och redigera ställningstagna inkomster enligt Mimer-modellen (`StallningstagenInkomst`).
Innehållet visas i den ordning som det skickas in i modulen.
Det går att lägga till, ändra och ta bort inkomster i tabellen, antingen via modaler eller direkt i tabellen (inline).
Det går att låsa modulen i visningsläge så att raderna inte går att redigera.

Alla fält är obligatoriska enligt Mimer-modellen: inkomsttyp, belopp, från och med, till och med, periodisering och datum.
Till och med kan inte vara tidigare än från och med.
När en inkomst läggs till sätts datum till dagens datum. Vid ändring går datum att redigera.

Modulen hämtar ingen data själv. Värdapplikationen skickar in inkomsterna med `v-model` och får tillbaka ändringarna samma väg.

:::warning Kräver FKUI 7 för redigering via modaler
Redigering via modaler använder `FCrudDataset` från FKUI 7. Visningsläget (`readonly`) och inline-redigering fungerar även med FKUI 6.
:::

:::info Inline-redigering
Vid inline-redigering kontrolleras att belopp, från och med, till och med och datum är ifyllda, men inte att till och med är efter från och med.
En ny rad läggs till direkt i tabellen med tomma datum som handläggaren fyller i.
:::

```import live-example
stallningstagna-inkomster-live-example.vue
```

## Kundens inkomster och inkomster i handläggningen

Använd två instanser av modulen: en i visningsläge för kundens inkomster och en redigerbar för inkomsterna i handläggningen.

```import
stallningstagna-inkomster-tva-listor-example.vue
```

## Redigering

### Via modaler

```import
stallningstagna-inkomster-modals-example.vue
```

### Inline

```import
stallningstagna-inkomster-inline-example.vue
```

## Visning

```import
stallningstagna-inkomster-readonly-example.vue
```

:::api
vue:StallningstagnaInkomster
:::
