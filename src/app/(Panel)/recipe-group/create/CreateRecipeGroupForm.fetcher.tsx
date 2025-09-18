import CreateRecipeGroupForm from "@/components/panel/recipeGroup/CreateRecipeGroupForm";
import { getRecipeItemsList } from "@/requests/recipeItem.fetch";

const CreateRecipeGroupFetcher = async () => {
    const recipeItems = await getRecipeItemsList("server", { pp: 1000 }).catch((e) => ({ records: [], page: 1, total: 0, pageTotal: 0 }));

    return (
        <>
            <CreateRecipeGroupForm recipeItems={recipeItems} />
        </>
    );
};

export default CreateRecipeGroupFetcher;
