import { Suspense, memo } from "react";
import { TbCoinFilled, TbCup, TbLoader3, TbUserFilled } from "react-icons/tb";
import IncomeFetcher from "./Income.fetcher";
import OrdersFetcher from "./Orders.fetcher";
import CustomersFetcher from "./Customers.fetcher";

const TopValues = () => {
    return (
        <div className="flex flex-wrap md:flex-nowrap items-center gap-6 w-full min-h-40">
            <span className="relative flex flex-col items-center justify-center w-full min-h-40 bg-neutral-100 p-6 rounded-lg isolate overflow-hidden">
                <TbCoinFilled className="absolute start-0 top-2 rotate-12 text-neutral-500 opacity-10 z-[-1]" size="12rem" />
                <header className="flex items-start justify-between gap-3">
                    <div className="flex flex-col items-center">
                        <span className="flex items-center gap-2">
                            <TbCoinFilled className="-mx-1" size="2rem" />
                            <b className="text-xl">درآمد</b>
                        </span>
                        <small className="opacity-80">میزان درآمد کل</small>
                    </div>
                </header>
                <div className="flex items-center gap-3 mt-auto">
                    <Suspense fallback={<TbLoader3 className="animate-spin" size="2rem" />}>
                        <IncomeFetcher />
                    </Suspense>
                </div>
            </span>

            <span className="relative flex flex-col items-center justify-center gap-4 w-full min-h-40 bg-neutral-100 p-6 rounded-lg isolate overflow-hidden">
                <TbCup className="absolute start-0 top-2 rotate-12 text-neutral-500 opacity-10 z-[-1]" size="12rem" />
                <header className="flex items-start justify-between gap-3">
                    <div className="flex flex-col items-center">
                        <span className="flex items-center gap-2">
                            <TbCup className="-mx-1" size="2rem" />
                            <b className="text-xl">سفارش</b>
                        </span>
                        <small className="opacity-80">تعداد سفارشات</small>
                    </div>
                </header>
                <div className="flex items-center gap-3 mt-auto">
                    <Suspense fallback={<TbLoader3 className="animate-spin" size="2rem" />}>
                        <OrdersFetcher />
                    </Suspense>
                </div>
            </span>

            <span className="relative flex flex-col items-center justify-center gap-4 w-full min-h-40 bg-neutral-100 p-6 rounded-lg isolate overflow-hidden">
                <TbUserFilled className="absolute start-0 top-2 rotate-12 text-neutral-500 opacity-10 z-[-1]" size="12rem" />
                <header className="flex items-start justify-between gap-3">
                    <div className="flex flex-col items-center">
                        <span className="flex items-center gap-2">
                            <TbUserFilled className="-mx-1" size="2rem" />
                            <b className="text-xl">کاربر</b>
                        </span>
                        <small className="opacity-80">میزان ثبت نامی ها</small>
                    </div>
                </header>
                <div className="flex items-center gap-3 mt-auto">
                    <Suspense fallback={<TbLoader3 className="animate-spin" size="2rem" />}>
                        <CustomersFetcher />
                    </Suspense>
                </div>
            </span>
        </div>
    );
};

export default memo(TopValues);
