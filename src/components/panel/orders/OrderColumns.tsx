"use client";
import { Button } from "@/components/shadcn/Button";
import { Order } from "@/requests/order.fetch";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { TbCup, TbMapPinDown, TbPackageExport, TbReceipt, TbTruckDelivery } from "react-icons/tb";
import OrderActions from "./OrderActions";

export const columns: ColumnDef<Order>[] = [
    {
        id: "id",
        header: "کد سفارش",
        cell: ({ row }) => {
            return <span dir="ltr">{row.original.orderCode}</span>;
        },
    },
    {
        id: "customer",
        header: "مشتری",
        cell: ({ row }) => {
            return <span>{`${row.original.user.firstName} ${row.original.user.lastName}`}</span>;
        },
    },
    {
        id: "orderType",
        header: "نوع سفارش",
        cell: ({ row }) => {
            let elm = <></>;
            switch (row.original.orderType) {
                case "dine-in":
                    elm = (
                        <span className="flex items-center gap-1">
                            <TbCup size="1.1rem" /> در محل
                        </span>
                    );
                    break;
                case "take-away":
                    elm = (
                        <span className="flex items-center gap-1">
                            <TbPackageExport size="1.1rem" /> بیرون بر
                        </span>
                    );
                    break;
                case "delivery":
                    elm = (
                        <span className="flex items-center gap-1">
                            <TbTruckDelivery size="1.1rem" /> ارسال پیک
                        </span>
                    );
                    break;
                case "branch-locals-delivery":
                    elm = (
                        <span className="flex items-center gap-1">
                            <TbMapPinDown size="1.1rem" /> دلیوری در محدوده
                        </span>
                    );
                    break;
            }
            return elm;
        },
    },
    {
        id: "status",
        header: "وضعیت",
        cell: ({ row }) => {
            let elm = <></>;
            switch (row.original.status) {
                case "pending-payment":
                    elm = (
                        <span className="inline-flex items-center gap-2 whitespace-nowrap p-0.5 px-2 text-xs font-semibold rounded-full bg-stone-100 text-stone-700">
                            <div className="w-2 h-2 rounded-full animate-pulse bg-stone-500"></div> منتظر پرداخت
                        </span>
                    );
                    break;
                case "new":
                    elm = (
                        <span className="inline-flex items-center gap-2 whitespace-nowrap p-0.5 px-2 text-xs font-semibold rounded-full bg-lime-100 text-lime-700">
                            <div className="w-2 h-2 rounded-full animate-pulse bg-lime-500"></div> جدید
                        </span>
                    );
                    break;
                case "processing":
                    elm = (
                        <span className="inline-flex items-center gap-2 whitespace-nowrap p-0.5 px-2 text-xs font-semibold rounded-full bg-sky-100 text-sky-700">
                            <div className="w-2 h-2 rounded-full animate-pulse bg-sky-500"></div> در حال اماده سازی
                        </span>
                    );
                    break;
                case "ready":
                    elm = (
                        <span className="inline-flex items-center gap-2 whitespace-nowrap p-0.5 px-2 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-700">
                            <div className="w-2 h-2 rounded-full animate-pulse bg-emerald-500"></div> اماده شده
                        </span>
                    );
                    break;
                case "done":
                    elm = (
                        <span className="inline-flex items-center gap-2 whitespace-nowrap p-0.5 px-2 text-xs font-semibold rounded-full bg-amber-100 text-amber-700">
                            <div className="w-2 h-2 rounded-full animate-pulse bg-amber-500"></div> تحویل شده
                        </span>
                    );
                    break;
                case "canceled":
                    elm = (
                        <span className="inline-flex items-center gap-2 whitespace-nowrap p-0.5 px-2 text-xs font-semibold rounded-full bg-rose-100 text-rose-700">
                            <div className="w-2 h-2 rounded-full animate-pulse bg-rose-500"></div> کنسل شده
                        </span>
                    );
                    break;
            }
            return elm;
        },
    },
    {
        id: "totalPrice",
        header: "قیمت (تومان)",
        cell: ({ row }) => {
            return (
                <>
                    <span>{Intl.NumberFormat().format(Number((row.original.payablePrice || row.original.totalPrice) * 1.1))}</span>
                    <i className="text-xs px-1 opacity-65">تومان</i>
                </>
            );
        },
    },
    {
        id: "branch",
        header: "شعبه",
        cell: ({ row }) => row.original.branch.name,
    },
    {
        id: "date",
        header: "تاریخ ثبت",
        cell: ({ row }) => Intl.DateTimeFormat("fa", { dateStyle: "medium", timeStyle: "short" }).format(new Date(row.original.createdAt)),
    },
    {
        id: "actions",
        header: "عملیات",
        cell: ({ row, table }) => {
            const updateOrder = async () => {
                table.options.meta?.refresh();
            };

            return (
                <div className="flex flex-wrap items-center gap-2 max-w-fit">
                    <Link href={`/orders/${row.original.orderCode}?v=${Date.now()}`} title="جزئیات سفارش">
                        <Button className="p-2.5 hover:bg-stone-700 group" variant="outline" size="sm">
                            <TbReceipt className="text-stone-700 group-hover:text-background" size="1.1rem" />
                        </Button>
                    </Link>
                    <OrderActions order={row.original} updateOrder={updateOrder} />
                </div>
            );
        },
    },
];
