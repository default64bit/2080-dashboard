import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage } from "@/components/shadcn/BreadCrumb";
import { Separator } from "@/components/shadcn/Seperator";
import { TbBinaryTree, TbChevronLeft, TbLayoutDashboard } from "react-icons/tb";
import Link from "next/link";
import { Suspense } from "react";
import CategoryListFetcher from "./CategoryList.fetcher";
import { Button } from "@/components/shadcn/Button";

const CategoriesPage = async () => {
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
                            <BreadcrumbPage>دسته بندی ها</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
                <div className="flex flex-wrap items-center justify-between gap-4 w-full">
                    <h1 className="flex items-center gap-2 text-3xl font-bold">
                        <TbBinaryTree className="shrink-0" size="2rem" />
                        <span>دسته بندی ها</span>
                        <span className="w-10 h-4 bg-cafe-success-700"></span>
                    </h1>
                    <Link href="/categories/create">
                        <Button className="bg-emerald-700">دسته بندی اصلی جدید</Button>
                    </Link>
                </div>
            </header>
            <Separator className="my-4" />
            <Suspense fallback="loading">
                <CategoryListFetcher />
            </Suspense>
        </>
    );
};

export default CategoriesPage;
