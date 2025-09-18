import EditComboForm from "@/components/panel/combos/EditComboForm";
import { Combo, getSingleCombo } from "@/requests/combo.fetch";
import { getAllProducts } from "@/requests/product.fetch";
import { getAllSizes } from "@/requests/size.fetch";

const EditComboFetcher = async ({ comboId }: { comboId: string }) => {
    const allPromises = await Promise.allSettled([
        // ...
        getAllProducts("server").catch(() => []),
        getAllSizes("server").catch(() => []),
        getSingleCombo("server", comboId).catch(() => undefined),
    ]);

    const products = allPromises[0].status == "fulfilled" ? allPromises[0].value : [];
    const sizes = allPromises[1].status == "fulfilled" ? allPromises[1].value : [];
    const combo = allPromises[2].status == "fulfilled" ? allPromises[2].value : undefined;

    if (!combo) return <></>;

    return (
        <>
            <EditComboForm sizes={sizes} products={products} combo={combo} />
        </>
    );
};

export default EditComboFetcher;
