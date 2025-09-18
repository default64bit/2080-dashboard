import { columns } from "@/components/panel/branches/BranchColumns";
import { DataTable } from "@/components/shadcn/DataTable";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { Branch, getBranchesList } from "@/requests/branch.fetch";

const BranchListFetcher = async () => {
    let { records, total, page, pageTotal } = await getBranchesList("server");

    const reFetchBranches = async (queryParam: QueryParam): Promise<PaginatedResponse<Branch>> => {
        "use server";
        return await getBranchesList("server", queryParam);
    };

    return (
        <>
            <DataTable columns={columns} data={records} paginationMetadata={{ total, page, pageTotal }} fetcher={reFetchBranches} />
        </>
    );
};

export default BranchListFetcher;
