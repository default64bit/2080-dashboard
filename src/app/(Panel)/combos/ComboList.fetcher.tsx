import { columns } from "@/components/panel/combos/ComboColumns";
import { DataTable } from "@/components/shadcn/DataTable";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { Combo, getCombosList } from "@/requests/combo.fetch";

const ComboListFetcher = async () => {
    let { records, total, page, pageTotal } = await getCombosList("server");

    const reFetchCombos = async (queryParam: QueryParam): Promise<PaginatedResponse<Combo>> => {
        "use server";
        return await getCombosList("server", queryParam);
    };

    return (
        <>
            <DataTable columns={columns} data={records} paginationMetadata={{ total, page, pageTotal }} fetcher={reFetchCombos} />
        </>
    );
};

export default ComboListFetcher;
