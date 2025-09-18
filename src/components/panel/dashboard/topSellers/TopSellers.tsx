import { TbFlame, TbLoader3 } from "react-icons/tb";
import { Suspense } from "react";
import TopSellersFetcher from "./TopSellers.fetcher";
import TopSellersTabs from "./TopSellersTabs";

const TopSellers = () => {
    return (
        <div className="relative flex flex-col gap-4 w-full h-64 bg-neutral-800 text-white p-6 rounded-lg">
            <header className="flex items-start justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2">
                    <span className="relative flex items-center justify-center">
                        <TbFlame className="absolute text-emerald-500" size="3rem" />
                        <TbFlame className="text-emerald-200" size="2.3rem" />
                    </span>
                    <b className="text-xl">پرفروش ها</b>
                </div>
                <TopSellersTabs />
            </header>
            <div className="relative flex items-center justify-center gap-4 w-full h-full grow">
                <Suspense fallback={<TbLoader3 className="animate-spin" size="3rem" />}>
                    <TopSellersFetcher />
                </Suspense>
            </div>
        </div>
    );
};

export default TopSellers;
