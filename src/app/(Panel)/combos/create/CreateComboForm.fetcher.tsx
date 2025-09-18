import CreateComboForm from "@/components/panel/combos/CreateComboForm";
import { getAllProducts } from "@/requests/product.fetch";
import { getAllSizes } from "@/requests/size.fetch";

const CreateComboFetcher = async () => {
    const allPromises = await Promise.allSettled([
        // ...
        getAllProducts("server").catch(() => []),
        getAllSizes("server").catch(() => []),
    ]);

    const products = allPromises[0].status == "fulfilled" ? allPromises[0].value : [];
    const sizes = allPromises[1].status == "fulfilled" ? allPromises[1].value : [];

    return (
        <>
            <CreateComboForm sizes={sizes} products={products} />
        </>
    );
};

export default CreateComboFetcher;
