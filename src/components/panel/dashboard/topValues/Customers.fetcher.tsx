import { getTopValue } from "@/requests/dashboard.fetch";
import NumberView from "./NumberView";

const CustomersFetcher = async () => {
    const customersStatistics = await getTopValue("server", "customers").catch(() => undefined);

    const updater = async (time: string) => {
        "use server";
        return await getTopValue("server", "customers", time).catch(() => undefined);
    };

    return <NumberView initialData={customersStatistics} unit="نفر" updater={updater} />;
};

export default CustomersFetcher;
