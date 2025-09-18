"use client";
import { ProductSalesResponse } from "@/requests/dashboard.fetch";
import { useContext, useEffect, useState } from "react";
import { TbCoin, TbCup } from "react-icons/tb";
import { DashboardContext } from "../Dashboard";

const SalesList = ({ initialProducts, updater }: { initialProducts: ProductSalesResponse[]; updater: (...args: any) => Promise<ProductSalesResponse[]> }) => {
    const dashboard = useContext(DashboardContext);

    const [products, setProducts] = useState<ProductSalesResponse[]>(initialProducts);

    const update = async () => {
        const products = await updater(dashboard.value.time);
        setProducts(products);
    };

    // when the dashboard time changed, trigger a value update with a provided method of update
    useEffect(() => {
        update();
    }, [dashboard.value.time]);

    return (
        <ul className="flex flex-col gap-6 w-full max-h-full md:min-h-96 pe-2 overflow-auto">
            {products.map((row, i) => (
                <li className="flex items-start gap-2 w-full" key={i}>
                    <img
                        className="w-20 aspect-square object-cover rounded-xl shadow-md shrink-0"
                        src={row.product?.images?.mainImage.src}
                        alt=""
                        loading="lazy"
                    />
                    <div className="flex flex-col gap-2 w-full">
                        <h4 className="font-bold text-lg min-h-7">{row.product?.name}</h4>
                        <div className="flex flex-col items-end gap-1 w-full -mt-8">
                            <span className="flex items-center gap-1 text-sm leading-none">
                                {Intl.NumberFormat().format(row.sells)} <small>بار</small>
                                <TbCup className="opacity-70 text-amber-900" size="1.2rem" />
                            </span>
                            <div className="relative w-full h-2.5 rounded-md bg-neutral-500/10 overflow-hidden">
                                <span className="absolute start-0 inline-block h-full rounded-s-md bg-emerald-600" style={{ width: `${20}%` }}></span>
                            </div>
                            <div className="relative w-full h-2.5 rounded-md bg-neutral-500/10 overflow-hidden">
                                <span className="absolute start-0 inline-block h-full rounded-s-md bg-emerald-500" style={{ width: `${20}%` }}></span>
                            </div>
                            <span className="flex items-center gap-1 text-sm leading-none">
                                {Intl.NumberFormat().format(row.income)} <small>تومن</small>
                                <TbCoin className="opacity-70 text-amber-900" size="1.2rem" />
                            </span>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default SalesList;
