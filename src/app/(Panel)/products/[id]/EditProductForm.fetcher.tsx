import EditProductForm from "@/components/panel/products/EditProductForm";
import { getLvl3Categories } from "@/requests/category.fetch";
import { Product, getSingleProduct } from "@/requests/product.fetch";
import { getRecipeGroupsList } from "@/requests/recipeGroup.fetch";
import { getAllSizes } from "@/requests/size.fetch";

const EditProductFetcher = async ({ productId }: { productId: string }) => {
    const allPromises = await Promise.allSettled([
        getAllSizes("server").catch(() => []),
        getLvl3Categories("server").catch(() => []),
        getRecipeGroupsList("server", { pp: 200 })
            .then((d) => d.records)
            .catch(() => []),
        getSingleProduct("server", productId).catch(() => undefined),
    ]);

    const sizes = allPromises[0].status == "fulfilled" ? allPromises[0].value : [];
    const categories = allPromises[1].status == "fulfilled" ? allPromises[1].value : [];
    const recipeGroups = allPromises[2].status == "fulfilled" ? allPromises[2].value : [];
    const product = allPromises[3].status == "fulfilled" ? allPromises[3].value : undefined;

    if (!product) return <></>;

    return (
        <>
            <EditProductForm sizes={sizes} categories={categories} recipeGroups={recipeGroups} product={product} />
        </>
    );
};

export default EditProductFetcher;
