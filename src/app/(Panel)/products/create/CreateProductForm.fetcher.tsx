import CreateProduct from "@/components/panel/products/CreateProductForm";
import { getLvl3Categories } from "@/requests/category.fetch";
import { getRecipeGroupsList } from "@/requests/recipeGroup.fetch";
import { getAllSizes } from "@/requests/size.fetch";

const CreateProductFetcher = async () => {
    const allPromises = await Promise.allSettled([
        getAllSizes("server").catch(() => []),
        getLvl3Categories("server").catch(() => []),
        getRecipeGroupsList("server", { pp: 200 })
            .then((d) => d.records)
            .catch(() => []),
    ]);

    const sizes = allPromises[0].status == "fulfilled" ? allPromises[0].value : [];
    const categories = allPromises[1].status == "fulfilled" ? allPromises[1].value : [];
    const recipeGroups = allPromises[2].status == "fulfilled" ? allPromises[2].value : [];

    return (
        <>
            <CreateProduct sizes={sizes} categories={categories} recipeGroups={recipeGroups} />
        </>
    );
};

export default CreateProductFetcher;
