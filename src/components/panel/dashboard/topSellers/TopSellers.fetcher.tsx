import { getTopSellers } from "@/requests/dashboard.fetch";
import { Dashboard } from "../Dashboard";
import Slider from "./Slider";

const TopSellersFetcher = async () => {
    const products = await getTopSellers("server", "products").catch(() => []);

    const updater = async (type: Dashboard["topSellersMode"], time: string) => {
        "use server";
        return await getTopSellers("server", type, time).catch(() => []);
    };

    return <Slider initialData={products} updater={updater} />;
};

export default TopSellersFetcher;
