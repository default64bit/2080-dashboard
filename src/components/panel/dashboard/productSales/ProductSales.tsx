import { Suspense } from "react";
import { TbCoffee, TbCoin, TbCup, TbLoader3 } from "react-icons/tb";
import ProductSalesFetcher from "./ProductSales.fetcher";

const ProductSales = () => {
    return (
        <div className="flex flex-col gap-6 w-full max-h-[980px] bg-neutral-100 p-6 rounded-lg grow">
            <header className="flex items-start justify-between gap-3 mb-3">
                <div className="flex flex-col items-start">
                    <span className="flex items-center gap-2">
                        <TbCoffee size="2rem" />
                        <b className="text-xl">فروش محصولات</b>
                    </span>
                    <small className="opacity-80">میزان فروش جزء هر محصول</small>
                </div>
            </header>
            <Suspense fallback={<TbLoader3 className="animate-spin" size="3rem" />}>
                <ProductSalesFetcher />
            </Suspense>
        </div>
    );
};

export default ProductSales;
