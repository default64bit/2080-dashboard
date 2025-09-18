import { getTopValue } from "@/requests/dashboard.fetch";
import NumberView from "./NumberView";

const IncomeFetcher = async () => {
    const incomeStatistics = await getTopValue("server", "income").catch(() => undefined);

    const updater = async (time: string) => {
        "use server";
        return await getTopValue("server", "income", time).catch(() => undefined);
    };

    return <NumberView initialData={incomeStatistics} unit="تومن" updater={updater} />;
};

export default IncomeFetcher;
