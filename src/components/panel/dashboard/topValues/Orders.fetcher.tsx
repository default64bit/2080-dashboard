import { getTopValue } from "@/requests/dashboard.fetch";
import NumberView from "./NumberView";

const OrdersFetcher = async () => {
    const ordersStatistics = await getTopValue("server", "orders").catch(() => undefined);

    const updater = async (time: string) => {
        "use server";
        return await getTopValue("server", "orders", time).catch(() => undefined);
    };

    return <NumberView initialData={ordersStatistics} unit="بار" updater={updater} />;
};

export default OrdersFetcher;
