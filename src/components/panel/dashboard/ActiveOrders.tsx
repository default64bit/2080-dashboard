"use client";
import { Separator } from "@/components/shadcn/Seperator";
import Link from "next/link";
import { TbAd2, TbCup, TbLink, TbReceipt, TbRefresh } from "react-icons/tb";
import { Button } from "@/components/shadcn/Button";
import { Order, getOrdersList } from "@/requests/order.fetch";
import { useEffect, useState } from "react";
import { PaginatedResponse } from "@/interfaces/request.interface";
import OrderStatus from "../orders/OrderStatus";
import OrderType from "../orders/OrderType";

const ActiveOrders = () => {
    const [orders, setOrders] = useState<PaginatedResponse<Order>>({ page: 1, pageTotal: 1, records: [], total: 0 });

    const loadOrders = async () => {
        const orders = await getOrdersList("client", { pp: 6, sort: "createdAt", sort_type: "desc" });
        setOrders(orders);
    };

    useEffect(() => {
        loadOrders();
    }, []);

    return (
        <div className="flex flex-col gap-6 w-full min-h-96 bg-neutral-800 text-white p-6 rounded-lg">
            <header className="flex items-center justify-between gap-2 w-full">
                <span className="flex items-center gap-2">
                    <TbAd2 size="2rem" />
                    <b className="text-2xl">سفارشات اخیر</b>
                    <Link className="flex items-center gap-0.5 text-sky-300 underline underline-offset-2 text-sm ms-3" href="/orders">
                        <TbLink size="1rem" />
                        مشاهده همه
                    </Link>
                </span>
                <div className="flex items-center gap-4">
                    <Button className="p-2 rounded-full text-white bg-neutral-500 hover:bg-neutral-600 hover:scale-105" onClick={loadOrders}>
                        <TbRefresh size="1.5rem" />
                    </Button>
                    <div className="relative flex items-center justify-center mx-2">
                        <span className="w-3 aspect-square rounded-full bg-emerald-300"></span>
                        <span className="absolute w-6 aspect-square rounded-full bg-emerald-300 animate-ping"></span>
                    </div>
                </div>
            </header>
            <Separator className="opacity-15" />
            <table className="w-full h-full -my-4 border-spacing-y-4 border-separate">
                <tbody>
                    {orders.records.map((order, i) => (
                        <tr className="bg-neutral-500/30" key={i}>
                            <td className="p-5 rounded-s-md">
                                <span dir="ltr">{order.orderCode}</span>
                            </td>
                            <td className="">
                                <OrderType order={order} />
                            </td>
                            <td className="">
                                <OrderStatus order={order} />
                            </td>
                            <td className="">
                                <span className="flex items-center gap-1">
                                    <span>{Intl.NumberFormat().format(order.totalPrice)}</span>
                                    <i className="text-xs px-1 opacity-65">تومان</i>
                                </span>
                            </td>
                            <td className="">{Intl.DateTimeFormat("fa", { dateStyle: "medium", timeStyle: "short" }).format(new Date(order.createdAt))}</td>
                            <td className="rounded-e-md" align="center">
                                <Link href={`/orders/${order.orderCode}`} title="جزئیات سفارش">
                                    <Button className="p-2.5 hover:bg-stone-700 group" variant="outline" size="sm">
                                        <TbReceipt className="text-stone-700 group-hover:text-background" size="1.1rem" />
                                    </Button>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ActiveOrders;
