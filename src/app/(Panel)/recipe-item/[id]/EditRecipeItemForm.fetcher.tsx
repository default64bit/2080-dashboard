import EditRecipeItemForm from "@/components/panel/recipeItem/EditRecipeItemForm";
import { getSingleRecipeItem, RecipeItem } from "@/requests/recipeItem.fetch";

const EditRecipeItemFormFetcher = async ({ recipeItemId }: { recipeItemId: string }) => {
    const recipeItem = await getSingleRecipeItem("server", recipeItemId).catch((e) => undefined);
    if (!recipeItem) return <></>;

    return (
        <>
            <EditRecipeItemForm recipeItem={recipeItem} />
        </>
    );
};

export default EditRecipeItemFormFetcher;
