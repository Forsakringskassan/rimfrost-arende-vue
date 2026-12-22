<script setup lang="ts">
import { useId, useTemplateRef } from "vue";
import { assertRef } from "@fkui/logic";
import { FButton, FSortFilterDataset, FTable, defineTableColumns, useModal } from "@fkui/vue";
import { dagensDatum } from "./model/dagens-datum";
import { type Periodisering, PERIODISERING_ETIKETT } from "./model/periodisering";
import { type StallningstagenInkomst } from "./model/stallningstagen-inkomst";
import { type StallningstagnaInkomsttyper, INKOMSTTYP_ETIKETT } from "./model/stallningstagna-inkomsttyper";

/**
 * Tvåvägs-bindning för raderna i tabellen
 */
const inkomster = defineModel<StallningstagenInkomst[]>({ required: true });

/**
 * Tvåvägs-bindning för valda rader (när selectable används).
 */
const selectedRows = defineModel<StallningstagenInkomst[]>("selectedRows", {
    default: () => [],
});

/**
 * Visar flera ställningstagna inkomster i en tabell som redigeras direkt i cellerna.
 *
 * Används när handläggaren behöver ändra, ta bort eller lägga till ställningstagna inkomster.
 */
const {
    rubrik = "Ställningstagna inkomster",
    selectable = undefined,
    sortable,
} = defineProps<{
    /** Ange egen rubrik på modulen. Default är "Ställningstagna inkomster" */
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

const rubrikId = useId();
const sortableTableRef = useTemplateRef("sortable-table");
const tableRef = useTemplateRef("table");

const { confirmModal } = useModal();

const columns = defineTableColumns([
    {
        key: "bedomdInkomstTyp",
        header: "Inkomsttyp",
        type: "select",
        editable: true,
        options: Object.values(INKOMSTTYP_ETIKETT),
        label() {
            return "Välj inkomsttyp";
        },
        // 1. Översätt radens kod till visningstext i dropplistan
        selected(row) {
            return INKOMSTTYP_ETIKETT[row.bedomdInkomstTyp];
        },

        // 2. Översätt vald visningstext tillbaka till kod när användaren byter val
        update(row, newValue) {
            const match = (Object.keys(INKOMSTTYP_ETIKETT) as StallningstagnaInkomsttyper[]).find(
                (kod) => INKOMSTTYP_ETIKETT[kod] === newValue,
            );
            if (match) {
                row.bedomdInkomstTyp = match;
            }
        },
    },
    {
        key: "bedomdInkomstBelopp",
        header: "Belopp",
        type: "text:currency",
        editable: true,
        validation: { required: {} },
    },
    {
        key: "bedomdInkomstFrom",
        header: "Från och med",
        type: "text:date",
        editable: true,
        validation: { required: {} },
    },
    {
        key: "bedomdInkomstTom",
        header: "Till och med",
        type: "text:date",
        editable: true,
        validation: { required: {} },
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
        // 1. Översätt radens kod till visningstext i dropplistan
        selected(row) {
            return PERIODISERING_ETIKETT[row.periodisering];
        },

        // 2. Översätt vald visningstext tillbaka till kod när användaren byter val
        update(row, newValue) {
            const match = (Object.keys(PERIODISERING_ETIKETT) as Periodisering[]).find(
                (kod) => PERIODISERING_ETIKETT[kod] === newValue,
            );
            if (match) {
                row.periodisering = match;
            }
        },
    },
    {
        key: "bedomdInkomstDatum",
        header: "Datum",
        type: "text:date",
        // Öppen fråga (SIN-Q5): ska datum gå att redigera eller alltid sättas automatiskt?
        editable: true,
        validation: { required: {} },
    },
    {
        type: "button",
        header: "Åtgärd",
        icon: "trashcan",
        size: "shrink",
        screenreaderText() {
            return "Ta bort rad";
        },
        onClick(row: StallningstagenInkomst) {
            void onRemoveRow(row);
        },
    },
]);

function onAddRow(): void {
    // attgora: gör så att den nya radens värden är tomma
    inkomster.value = [
        ...inkomster.value,
        {
            bedomdInkomstTyp: "pgi",
            bedomdInkomstBelopp: 0,
            bedomdInkomstFrom: "",
            bedomdInkomstTom: "",
            periodisering: "manad",
            bedomdInkomstDatum: dagensDatum(),
        },
    ];
}

async function onRemoveRow(row: StallningstagenInkomst): Promise<void> {
    const aktuellTabell = sortable ? sortableTableRef : tableRef;
    assertRef(aktuellTabell);

    const confirmed = await confirmModal({
        heading: "Ta bort inkomst",
        content: `Vill du verkligen ta bort ${INKOMSTTYP_ETIKETT[row.bedomdInkomstTyp]} med belopp ${row.bedomdInkomstBelopp} kr?`,
        confirm: "Ja, ta bort",
        dismiss: "Nej, avbryt",
    });

    if (confirmed) {
        aktuellTabell.value.withTabstopBehaviour("row-removal", () => {
            inkomster.value = inkomster.value.filter((rad) => rad !== row);
        });
    }
}
// attgora: Låt konsumenten välja vilka attribut som ska vara sorterbara
const sortableAttributes = {
    bedomdInkomstBelopp: "Belopp",
    bedomdInkomstFrom: "Från och med",
    bedomdInkomstTom: "Till och med",
    bedomdInkomstDatum: "Datum",
};
</script>

<template>
    <div>
        <h2 :id="rubrikId">{{ rubrik }}</h2>
        <f-sort-filter-dataset
            v-if="sortable"
            :data="inkomster"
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
                    :aria-labelledby="rubrikId"
                ></f-table>
            </template>
        </f-sort-filter-dataset>
        <f-table
            v-else
            ref="table"
            v-model:selected-rows="selectedRows"
            :rows="inkomster"
            :columns
            :selectable
            :aria-labelledby="rubrikId"
            data-test="inline-table"
        ></f-table>
        <f-button size="medium" variant="secondary" data-test="add-row-button" @click="onAddRow">
            Lägg till ny <span class="sr-only">inkomst</span>
        </f-button>
    </div>
</template>
