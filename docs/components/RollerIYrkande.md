---
title: Roller i yrkande
status: WIP
layout: component
component: RollerIYrkande
---

En modul för att visa och redigera vilka personer och organisationer som är kopplade till ett yrkande och vilken roll de har, enligt Mimer-modellen (`RollIYrkande`).
En person eller organisation med flera roller visas som en rad per roll.
Det går att låsa modulen i visningsläge så att raderna inte går att redigera.

Handläggaren lägger till en koppling genom att välja person eller organisation, fylla i personnummer eller organisationsnummer och välja en roll.
Numren valideras med FKUI:s fält för personnummer och organisationsnummer, inklusive kontrollsiffra.
Vid ändring går bara rollen att byta. Den som vill byta person eller organisation tar bort kopplingen och lägger till en ny.
Samma nummer kan inte ha samma roll två gånger.

Rollerna är de gemensamma BAS-rollerna i Mimers referensdata `YrkanderollTyper`: Sökande, Den som initierar sakfrågan, Den som sakfrågan avser, Den som vårdas, Ombud och Ställföreträdare.

Modulen hämtar ingen data själv. Värdapplikationen skickar in kopplingarna med `v-model` och får tillbaka ändringarna samma väg.
Nya kopplingar får ett nytt id (UUID) i modulen. Vid ändring behålls kopplingens id.
Vid ändring uppdaterar FKUI:s `FCrudDataset` kopplingsobjektet på plats. Värdapplikationen bör därför inte dela objekten med en sparad ögonblicksbild.

:::warning Kräver FKUI 7 för redigering
Redigering använder `FCrudDataset` från FKUI 7. Visningsläget (`readonly`) fungerar även med FKUI 6.
:::

:::info Namn och nummerformat
Modulen slår inte upp namn. Namnkolumnen visar `namn` om värdapplikationen skickar med det.
Personnummer sparas med 12 siffror (ÅÅÅÅMMDD-NNNN), som FKUI:s fält ger, och visas med 10 siffror. Organisationsnummer sparas och visas som NNNNNN-NNNN.
:::

```import live-example
roller-i-yrkande-live-example.vue
```

## Redigering

```import
roller-i-yrkande-redigera-example.vue
```

## Visning

```import
roller-i-yrkande-readonly-example.vue
```

:::api
vue:RollerIYrkande
:::
