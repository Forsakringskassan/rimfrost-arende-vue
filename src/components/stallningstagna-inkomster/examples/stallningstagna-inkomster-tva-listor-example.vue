<script setup lang="ts">
import { ref } from "vue";
import {
    type StallningstagenInkomst,
    StallningstagnaInkomster,
} from "@forsakringskassan/rimfrost-arende-vue";

/* Kundens inkomster visas utan möjlighet att redigera. */
const kundensInkomster = ref<StallningstagenInkomst[]>([
    {
        bedomdInkomstTyp: "pgi",
        bedomdInkomstBelopp: 420_000,
        bedomdInkomstFrom: "2026-01-01",
        bedomdInkomstTom: "2026-12-31",
        periodisering: "ar",
        bedomdInkomstDatum: "2026-11-24",
    },
    {
        bedomdInkomstTyp: "bgi",
        bedomdInkomstBelopp: 35_000,
        bedomdInkomstFrom: "2026-06-01",
        bedomdInkomstTom: "2026-12-31",
        periodisering: "manad",
        bedomdInkomstDatum: "2026-11-24",
    },
    {
        bedomdInkomstTyp: "hushallsinkomst",
        bedomdInkomstBelopp: 52_000,
        bedomdInkomstFrom: "2026-01-01",
        bedomdInkomstTom: "2026-06-30",
        periodisering: "manad",
        bedomdInkomstDatum: "2026-11-24",
    },
]);

/* Inkomsterna i handläggningen kan läggas till, ändras och tas bort. */
const inkomsterIHandlaggningen = ref<StallningstagenInkomst[]>([]);
</script>

<template>
    <stallningstagna-inkomster v-model="kundensInkomster" rubrik="Kundens inkomster" readonly />
    <stallningstagna-inkomster
        v-model="inkomsterIHandlaggningen"
        rubrik="Inkomster i handläggningen"
    />
</template>
