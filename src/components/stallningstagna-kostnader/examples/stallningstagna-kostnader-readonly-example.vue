<script setup lang="ts">
import { ref } from "vue";
import { type StallningstagenKostnad } from "../model/stallningstagen-kostnad";
import { StallningstagnaKostnader } from "@forsakringskassan/rimfrost-arende-vue";

const mockStallningstagnaKostnader = ref<StallningstagenKostnad[]>([
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 3500,
        bedomdKostnadFrom: "2027-03-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "manad",
    },
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 3000,
        bedomdKostnadFrom: "2026-12-01",
        bedomdkostnadTom: "2027-03-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "manad",
    },
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 2500,
        bedomdKostnadFrom: "2026-06-01",
        bedomdkostnadTom: "2026-12-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "manad",
    },
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 2000,
        bedomdKostnadFrom: "2025-01-01",
        bedomdkostnadTom: "2026-06-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "manad",
    },
    {
        bedomdIKostnadTyp: "forsorjningskostnad",
        bedomdKostnadBelopp: 5321,
        bedomdKostnadFrom: "2025-01-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "manad",
    },
]);
</script>

<template>
    <stallningstagna-kostnader v-model="mockStallningstagnaKostnader" readonly />
</template>
