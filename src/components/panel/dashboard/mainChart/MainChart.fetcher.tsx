import { getMainChart } from "@/requests/dashboard.fetch";
import { Dashboard } from "../Dashboard";
import ChartBox from "./ChartBox";

const MainChartFetcher = async () => {
    const { data, labels } = await getMainChart("server", "income").catch(() => ({ data: [], labels: [] }));

    const updater = async (type: Dashboard["mainChartMode"], time: string) => {
        "use server";
        return await getMainChart("server", type, time).catch(() => ({ data: [], labels: [] }));
    };

    return <ChartBox initialData={data} initialLabels={labels} updater={updater} />;
};

export default MainChartFetcher;
