import { columns } from "@/components/panel/recipeGroup/RecipeGroupColumns";
import { DataTable } from "@/components/shadcn/DataTable";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { getRecipeGroupsList, RecipeGroup } from "@/requests/recipeGroup.fetch";

const RecipeGroupListFetcher = async () => {
    let { records, total, page, pageTotal } = await getRecipeGroupsList("server");

    const reFetchRecipeGroup = async (queryParam: QueryParam): Promise<PaginatedResponse<RecipeGroup>> => {
        "use server";
        return await getRecipeGroupsList("server", queryParam);
    };

    return (
        <>
            <DataTable columns={columns} data={records} paginationMetadata={{ total, page, pageTotal }} fetcher={reFetchRecipeGroup} />
        </>
    );
};

export default RecipeGroupListFetcher;
