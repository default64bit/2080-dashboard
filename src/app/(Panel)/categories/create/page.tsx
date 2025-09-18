import CreateCategoryForm from "@/components/panel/categories/CreateCategoryForm";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage } from "@/components/shadcn/BreadCrumb";
import { Separator } from "@/components/shadcn/Seperator";
import Link from "next/link";
import { Suspense } from "react";
import { TbBinaryTree, TbChevronLeft, TbLayoutDashboard } from "react-icons/tb";

const CategoryCreatePage = () => {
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
                            <BreadcrumbLink asChild>
                                <Link className="flex gap-1 w-full" href="/categories">
                                    <span>دسته بندی ها</span>
                                </Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <TbChevronLeft />
                        <BreadcrumbItem>
                            <BreadcrumbPage>ساخت دسته بندی</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
                <h1 className="flex items-center gap-2 text-3xl font-bold">
                    <TbBinaryTree className="shrink-0" size="2rem" />
                    <span>ساخت دسته بندی</span>
                    <span className="w-10 h-4 bg-cafe-success-700"></span>
                </h1>
            </header>
            <Separator className="my-4" />
            <Suspense fallback="loading">
                <CreateCategoryForm />
            </Suspense>
        </>
    );
};

export default CategoryCreatePage;
