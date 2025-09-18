import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage } from "@/components/shadcn/BreadCrumb";
import { Separator } from "@/components/shadcn/Seperator";
import { TbBoxMultiple, TbChevronLeft, TbLayoutDashboard } from "react-icons/tb";
import Link from "next/link";
import { Suspense } from "react";
import { Button } from "@/components/shadcn/Button";
import ComboListFetcher from "./ComboList.fetcher";

const CombosPage = async () => {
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
                            <BreadcrumbPage>کمبو ها</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
                <div className="flex flex-wrap items-center justify-between gap-4 w-full">
                    <h1 className="flex items-center gap-2 text-3xl font-bold">
                        <TbBoxMultiple className="shrink-0" size="2rem" />
                        <span>کمبو ها</span>
                        <span className="w-10 h-4 bg-cafe-success-700"></span>
                    </h1>
                    <div className="flex items-center gap-2">
                        <Link href="/combos/sort">
                            <Button className="">ترتیب بندی کمبوها</Button>
                        </Link>
                        <Link href="/combos/create">
                            <Button className="bg-emerald-700">کمبو جدید</Button>
                        </Link>
                    </div>
                </div>
            </header>
            <Separator className="my-4" />
            <Suspense fallback="loading">
                <ComboListFetcher />
            </Suspense>
        </>
    );
};

export default CombosPage;
