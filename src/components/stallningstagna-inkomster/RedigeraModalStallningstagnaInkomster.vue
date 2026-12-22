<script setup lang="ts">
import { useId, useTemplateRef } from "vue";
import {
    type FCrudDatasetCommitCreate,
    type FCrudDatasetCommitDelete,
    type FCrudDatasetCommitUpdate,
    FCrudDataset,
    FSortFilterDataset,
    FTable,
    defineTableColumns,
    useModal,
} from "@fkui/vue";
import AndraStallningstagenInkomstFormModal from "./AndraStallningstagenInkomstFormModal.vue";
import NyStallningstagenInkomstFormModal from "./NyStallningstagenInkomstFormModal.vue";
import { dagensDatum } from "./model/dagens-datum.ts";
import { PERIODISERING_ETIKETT } from "./model/periodisering.ts";
import { type StallningstagenInkomst } from "./model/stallningstagen-inkomst.ts";
import { INKOMSTTYP_ETIKETT } from "./model/stallningstagna-inkomsttyper.ts";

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
 * Visar flera ställningstagna inkomster i en tabell.
 *
 * Används när handläggaren behöver ändra, ta bort eller lägga till ställningstagna inkomster via modaler.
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

const columns = defineTableColumns([
    {
        key: "bedomdInkomstTyp",
        header: "Inkomsttyp",
        type: "text",
        value: (row: StallningstagenInkomst) => INKOMSTTYP_ETIKETT[row.bedomdInkomstTyp],
    },
    {
        key: "bedomdInkomstBelopp",
        header: "Belopp",
        type: "text:currency",
    },
    {
        key: "bedomdInkomstFrom",
        header: "Från och med",
        type: "text:date",
    },
    {
        key: "bedomdInkomstTom",
        header: "Till och med",
        type: "text:date",
    },
    {
        key: "periodisering",
        header: "Periodisering",
        type: "text",
        value: (row: StallningstagenInkomst) => PERIODISERING_ETIKETT[row.periodisering],
    },
    {
        key: "bedomdInkomstDatum",
        header: "Datum",
        type: "text:date",
    },
    {
        type: "button",
        header: "Ändra",
        icon: "pen",
        size: "shrink",
        screenreaderText() {
            return "Ändra rad";
        },
        onClick(row: StallningstagenInkomst) {
            crud.value?.updateItem(row);
        },
    },
    {
        type: "button",
        header: "Ta bort",
        icon: "trashcan",
        size: "shrink",
        screenreaderText() {
            return "Ta bort rad";
        },
        onClick(row: StallningstagenInkomst) {
            crud.value?.deleteItem(row);
        },
    },
]);

const crud = useTemplateRef("crud");
const rubrikId = useId();
const { formModal, confirmModal } = useModal();

// attgora: Låt konsumenten välja vilka attribut som ska vara sorterbara
const sortableAttributes = {
    bedomdInkomstBelopp: "Belopp",
    bedomdInkomstFrom: "Från och med",
    bedomdInkomstTom: "Till och med",
    bedomdInkomstDatum: "Datum",
};

function beskrivning(inkomst: StallningstagenInkomst): string {
    return `${INKOMSTTYP_ETIKETT[inkomst.bedomdInkomstTyp]} med belopp ${inkomst.bedomdInkomstBelopp} kr`;
}

async function onCreate(commit: FCrudDatasetCommitCreate<StallningstagenInkomst>): Promise<void> {
    try {
        const nyInkomst = await formModal<StallningstagenInkomst>(NyStallningstagenInkomstFormModal, {
            props: {
                heading: "Lägg till inkomst",
                confirmText: "Lägg till",
                datum: dagensDatum(),
            },
        });
        commit(nyInkomst, `${beskrivning(nyInkomst)} har lagts till`);
    } catch {
        /* user cancelled */
    }
}

async function onUpdate(
    inkomst: StallningstagenInkomst,
    commit: FCrudDatasetCommitUpdate<StallningstagenInkomst>,
): Promise<void> {
    try {
        const modified = await formModal<StallningstagenInkomst>(AndraStallningstagenInkomstFormModal, {
            props: { heading: "Ändra inkomst", confirmText: "Spara", value: inkomst },
        });
        commit(modified, `${beskrivning(modified)} har ändrats`);
    } catch {
        /* user cancelled */
    }
}

async function onDelete(inkomst: StallningstagenInkomst, commit: FCrudDatasetCommitDelete): Promise<void> {
    const confirmed = await confirmModal({
        heading: "Ta bort inkomst",
        content: `Vill du verkligen ta bort ${beskrivning(inkomst)}?`,
        confirm: "Ja, ta bort",
        dismiss: "Nej, avbryt",
    });
    if (!confirmed) {
        return;
    }

    commit(`${beskrivning(inkomst)} har tagits bort`);
}
</script>

<template>
    <h2 :id="rubrikId">{{ rubrik }}</h2>
    <f-crud-dataset ref="crud" v-model="inkomster" :on-create :on-update :on-delete>
        <f-sort-filter-dataset v-if="sortable" :data="inkomster" :sortable-attributes show-sort show-filter>
            <template #default="{ sortFilterResult }">
                <f-table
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
            v-model:selected-rows="selectedRows"
            :rows="inkomster"
            :columns
            :selectable
            :aria-labelledby="rubrikId"
        ></f-table>
        <template #add-button> Lägg till ny <span class="sr-only">inkomst</span> </template>
    </f-crud-dataset>
</template>
