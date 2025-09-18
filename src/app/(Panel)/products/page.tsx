import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage } from "@/components/shadcn/BreadCrumb";
import { Separator } from "@/components/shadcn/Seperator";
import { TbChevronLeft, TbCoffee, TbLayoutDashboard } from "react-icons/tb";
import Link from "next/link";
import ProductListFetcher from "./ProductList.fetcher";
import { Suspense } from "react";
import { Button } from "@/components/shadcn/Button";
import { getLvl3Categories } from "@/requests/category.fetch";
import ProductFilters from "@/components/panel/products/ProductFilters";

const ProductsPage = async () => {
    let categories = await getLvl3Categories("server");

    return (
        <>
            <header className="flex flex-col items-start gap-3">
                <Breadcrumb className="ms-1">
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink asChild>
                                <Link className="flex gap-1 w-full" href="/">
                                    <TbLayoutDashboard size="1.1rem" />
                                    <span>داشبورد</span>
                                </Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <TbChevronLeft />
                        <BreadcrumbItem>
                            <BreadcrumbPage>محصولات</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
                <div className="flex flex-wrap items-center justify-between gap-4 w-full">
                    <div className="flex flex-wrap md:flex-nowrap items-center gap-2">
                        <h1 className="flex items-center gap-2 text-3xl font-bold">
                            <TbCoffee className="shrink-0" size="2rem" />
                            <span>محصولات</span>
                            <span className="w-10 h-4 bg-cafe-success-700"></span>
                        </h1>
                        <ProductFilters categories={categories} />
                    </div>
                    <Link href="/products/create">
                        <Button className="bg-emerald-700">محصول جدید</Button>
                    </Link>
                </div>
            </header>
            <Separator className="my-4" />
            <Suspense fallback="loading">
                <ProductListFetcher />
            </Suspense>
        </>
    );
};

export default ProductsPage;
