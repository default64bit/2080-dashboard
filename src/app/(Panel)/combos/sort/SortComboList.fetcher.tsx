import SortComboList from "@/components/panel/combos/SortComboList";
import { PaginatedResponse } from "@/interfaces/request.interface";
import { Combo, getCombosList } from "@/requests/combo.fetch";

const SortComboFetcher = async () => {
    const allPromises = await Promise.allSettled([
        // ...
        getCombosList("server", { pp: 200 }).catch(() => ({ records: [], page: 1, pageTotal: 0, total: 0 })),
    ]);

    const combos: PaginatedResponse<Combo> = allPromises[0].status == "fulfilled" ? allPromises[0].value : { records: [], page: 1, pageTotal: 0, total: 0 };

    return (
        <>
            <SortComboList combos={combos.records} />
        </>
    );
};

export default SortComboFetcher;
