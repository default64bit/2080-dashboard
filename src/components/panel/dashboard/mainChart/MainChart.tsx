import ChartTabs from "./ChartTabs";
import MainChartFetcher from "./MainChart.fetcher";
import { Suspense } from "react";
import { TbExclamationCircle, TbLoader3 } from "react-icons/tb";

const MainChart = () => {
    return (
        <div className="flex flex-col gap-3 w-full bg-neutral-100 p-6 rounded-lg">
            <header className="flex items-start justify-between gap-2 w-full">
                <ChartTabs />
                <small className="flex items-center gap-1 opacity-50 text-xs">
                    <TbExclamationCircle size="1rem" /> کمترین بازه نمودار به صورت هفتگیست
                </small>
            </header>
            <div className="flex items-center justify-center w-full min-h-[500px] -mt-6">
                <Suspense fallback={<TbLoader3 className="animate-spin" size="5rem" />}>
                    <MainChartFetcher />
                </Suspense>
            </div>
        </div>
    );
};

export default MainChart;
