import { type RollIYrkande } from "./model/roll-i-yrkande";

/**
 * Mock-data för roller i yrkande. Numren är testnummer med giltig kontrollsiffra.
 */
export const rollerIYrkande: RollIYrkande[] = [
    {
        id: "0b9f5c3e-6d1a-4f6e-9a51-2c1f6b7d8e01",
        individ: { idTyp: "PERSONNUMMER", varde: "19850101-1236" },
        yrkanderoll: "BAS_SOKANDE",
        namn: "Anna Andersson",
    },
    {
        id: "0b9f5c3e-6d1a-4f6e-9a51-2c1f6b7d8e02",
        individ: { idTyp: "PERSONNUMMER", varde: "19850101-1236" },
        yrkanderoll: "BAS_DEN_SOM_SAKFRAGAN_AVSER",
        namn: "Anna Andersson",
    },
    {
        id: "0b9f5c3e-6d1a-4f6e-9a51-2c1f6b7d8e03",
        individ: { idTyp: "PERSONNUMMER", varde: "19900315-4565" },
        yrkanderoll: "BAS_STALLFORETRADARE",
    },
    {
        id: "0b9f5c3e-6d1a-4f6e-9a51-2c1f6b7d8e04",
        individ: { idTyp: "ORGANISATIONSNUMMER", varde: "556677-8899" },
        yrkanderoll: "BAS_OMBUD",
        namn: "Djurkliniken AB",
    },
];
