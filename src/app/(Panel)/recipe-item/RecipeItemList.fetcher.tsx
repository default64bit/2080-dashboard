import { columns } from "@/components/panel/recipeItem/RecipeItemColumns";
import { DataTable } from "@/components/shadcn/DataTable";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { getRecipeItemsList, RecipeItem } from "@/requests/recipeItem.fetch";

const RecipeItemListFetcher = async () => {
    let { records, total, page, pageTotal } = await getRecipeItemsList("server");

    const reFetchRecipeItem = async (queryParam: QueryParam): Promise<PaginatedResponse<RecipeItem>> => {
        "use server";
        return await getRecipeItemsList("server", queryParam);
    };

    return (
        <>
            <DataTable columns={columns} data={records} paginationMetadata={{ total, page, pageTotal }} fetcher={reFetchRecipeItem} />
        </>
    );
};

export default RecipeItemListFetcher;
