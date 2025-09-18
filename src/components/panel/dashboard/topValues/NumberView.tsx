"use client";
import { TopValueResponse } from "@/requests/dashboard.fetch";
import { TbCaretDownFilled, TbCaretUpFilled } from "react-icons/tb";
import { DashboardContext } from "../Dashboard";
import { useContext, useEffect, useState } from "react";
import clsx from "clsx";

const NumberView = ({
    initialData,
    unit,
    updater,
}: {
    initialData?: TopValueResponse;
    unit?: string;
    updater: (...args: any) => Promise<TopValueResponse | undefined>;
}) => {
    const dashboard = useContext(DashboardContext);

    const [data, setData] = useState<TopValueResponse | undefined>(initialData);
    const [isPositive, setIsPositive] = useState<boolean>((data?.percent || 0) > 0);

    const update = async () => {
        const newData = await updater(dashboard.value.time);
        setData(newData);
        setIsPositive((newData?.percent || 0) > 0);
    };

    // when the dashboard time changed, trigger a value update with a provided method of update
    useEffect(() => {
        update();
    }, [dashboard.value.time]);

    return (
        <>
            <div className="flex items-center gap-2 text-4xl">
                <b className="font-black">{Intl.NumberFormat().format(data?.value || 0)}</b>
                <small className="text-base font-bold">{unit}</small>
            </div>
            <div className={clsx("flex items-center border p-3 py-1 pb-0.5 ps-1 rounded-full text-sm", isPositive ? "text-emerald-500" : "text-rose-500")}>
                {isPositive ? <TbCaretUpFilled className="" size="1.25rem" /> : <TbCaretDownFilled className="-mt-1" size="1.25rem" />}
                <b>{data?.percent || 0}%</b>
            </div>
        </>
    );
};

export default NumberView;
