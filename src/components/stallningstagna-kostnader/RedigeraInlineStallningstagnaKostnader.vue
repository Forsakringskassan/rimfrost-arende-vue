<script setup lang="ts">
import { useTemplateRef } from "vue";
import { assertRef } from "@fkui/logic";
import { FButton, FSortFilterDataset, FTable, defineTableColumns, removeTableRows, useModal } from "@fkui/vue";
import { type Periodisering, PERIODISERING_ETIKETT } from "./model/periodisering";
import { type StallningstagenKostnad } from "./model/stallningstagen-kostnad";
import { type StallningstagnaKostnadstyper, KOSTNADSTYP_ETIKETT } from "./model/stallningstagna-kostnadstyper";

/**
 * Tvåvägs-bindning för raderna i tabellen
 */
const kostnader = defineModel<StallningstagenKostnad[]>({ required: true });

/**
 * Tvåvägs-bindning för valda rader (när selectable används).
 */
const selectedRows = defineModel<StallningstagenKostnad[]>("selectedRows", {
    default: () => [],
});

/**
 * Visar flera ställningstagna kostnader i en tabell.
 *
 * Används när handläggaren behöver ändra, ta bort eller lägga till ställningstagna kostnader.
 */
const {
    rubrik = "Ställningstagna kostnader",
    selectable = undefined,
    sortable,
} = defineProps<{
    /** Ange egen rubrik på modulen. Default är "Ställningstagna kostnader" */
    rubrik?: string;
    /** Aktiverar FSortFilterDataset (sökruta + sortering). */
    sortable?: boolean;
    /**
     * Gör raderna valbara.
     * - `"single"` — endast en rad
     * - `"multi"` — flera rader
     * - undefined — avstängt
     */
    selectable?: "single" | "multi" | undefined;
}>();

const tableRef = sortable ? useTemplateRef("sortable-table") : useTemplateRef("table");

const { confirmModal } = useModal();

const columns = defineTableColumns([
    {
        key: "bedomdIKostnadTyp",
        header: "Kostnadstyp",
        type: "select",
        editable: true,
        options: Object.values(KOSTNADSTYP_ETIKETT),
        label() {
            return "Välj kostnadstyp";
        },
        // 1. Översätt radens key till visningstext (value) i dropplistan
        selected(row) {
            return KOSTNADSTYP_ETIKETT[row.bedomdIKostnadTyp];
        },

        // 2. Översätt vald visningstext tillbaka till key när användaren byter val
        update(row, newValue) {
            const match = (Object.keys(KOSTNADSTYP_ETIKETT) as StallningstagnaKostnadstyper[]).find(
                (key) => KOSTNADSTYP_ETIKETT[key] === newValue,
            );
            if (match) {
                row.bedomdIKostnadTyp = match;
            }
        },
    },
    {
        key: "bedomdKostnadBelopp",
        header: "Belopp",
        type: "text:currency",
        editable: true,
    },
    {
        key: "bedomdKostnadFrom",
        header: "Från och med",
        type: "text:date",
        editable: true,
    },
    {
        key: "bedomdkostnadTom",
        header: "Till och med",
        type: "text:date",
        editable: true,
    },
    {
        key: "periodisering",
        header: "Periodisering",
        type: "select",
        editable: true,
        options: Object.values(PERIODISERING_ETIKETT),
        label() {
            return "Välj periodisering";
        },
        // 1. Översätt radens key till visningstext (value) i dropplistan
        selected(row) {
            return PERIODISERING_ETIKETT[row.periodisering];
        },

        // 2. Översätt vald visningstext tillbaka till key när användaren byter val
        update(row, newValue) {
            const match = (Object.keys(PERIODISERING_ETIKETT) as Periodisering[]).find(
                (key) => PERIODISERING_ETIKETT[key] === newValue,
            );
            if (match) {
                row.periodisering = match;
            }
        },
    },
    {
        key: "bedomdKostnadDatum",
        header: "Datum",
        type: "text:date",
        editable: true, // Ska Datum kolumnen vara redigerbar? Eller ska den sättas automatiskt till dagens datum när raden ändras?
    },
    {
        type: "button",
        header: "Åtgärd",
        icon: "trashcan",
        size: "shrink",
        screenreaderText() {
            return "Ta bort rad";
        },
        onClick(row: StallningstagenKostnad) {
            void onRemoveRow(row);
        },
    },
]);

function onAddRow(): void {
    const dagensDatum: string = new Date().toISOString().slice(0, 10);
    // attgora: gör så att den nya radens värden är null
    kostnader.value.push({
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 0,
        bedomdKostnadFrom: "",
        periodisering: "manad",
        bedomdKostnadDatum: dagensDatum,
    });
}

async function onRemoveRow(row: StallningstagenKostnad): Promise<void> {
    assertRef(tableRef);

    const confirmed = await confirmModal({
        heading: "Ta bort kostnad",
        content: `Vill du verkligen radera ${row.bedomdIKostnadTyp} med belopp ${row.bedomdKostnadBelopp}kr?`,
        confirm: "Ja, ta bort",
        dismiss: "Nej, avbryt",
    });

    if (confirmed) {
        tableRef.value.withTabstopBehaviour("row-removal", () => {
            removeTableRows(kostnader.value, row);
        });
    }
}
// attgora: Låt konsumenten välja vilka attribut som ska vara sorterbara
const sortableAttributes = {
    bedomdKostnadBelopp: "Belopp",
    bedomdKostnadFrom: "Från och med",
    bedomdkostnadTom: "Till och med",
    bedomdKostnadDatum: "Datum",
};
</script>

<template>
    <div>
        <h2 id="rubrik">{{ rubrik }}</h2>
        <f-sort-filter-dataset
            v-if="sortable"
            :data="kostnader"
            :sortable-attributes
            show-sort
            show-filter
            data-test="sort-filter-dataset"
        >
            <template #default="{ sortFilterResult }">
                <f-table
                    ref="sortable-table"
                    v-model:selected-rows="selectedRows"
                    :rows="sortFilterResult"
                    :columns
                    :selectable
                ></f-table>
            </template>
        </f-sort-filter-dataset>
        <f-table
            v-else
            ref="table"
            v-model:selected-rows="selectedRows"
            :rows="kostnader"
            :columns
            :selectable
            data-test="inline-table"
        ></f-table>
        <f-button size="medium" variant="secondary" data-test="add-row-button" @click="onAddRow">
            Lägg till ny <span class="sr-only">kostnad</span>
        </f-button>
    </div>
</template>
