import EditRecipeGroupForm from "@/components/panel/recipeGroup/EditRecipeGroupForm";
import { getSingleRecipeGroup, RecipeGroup } from "@/requests/recipeGroup.fetch";
import { getRecipeItemsList } from "@/requests/recipeItem.fetch";

const EditRecipeGroupFormFetcher = async ({ recipeGroupId }: { recipeGroupId: string }) => {
    const recipeItems = await getRecipeItemsList("server", { pp: 1000 }).catch((e) => ({ records: [], page: 1, total: 0, pageTotal: 0 }));
    const recipeGroup = await getSingleRecipeGroup("server", recipeGroupId).catch((e) => undefined);
    if (!recipeGroup) return <></>;

    return (
        <>
            <EditRecipeGroupForm recipeGroup={recipeGroup} recipeItems={recipeItems} />
        </>
    );
};

export default EditRecipeGroupFormFetcher;
