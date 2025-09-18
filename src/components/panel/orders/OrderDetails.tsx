"use client";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/shadcn/Card";
import { useToast } from "@/components/shadcn/UseToast";
import { Order, getSingleOrder, printOrder, sendToPos } from "@/requests/order.fetch";
import OrderStatus from "./OrderStatus";
import OrderType from "./OrderType";
import { Separator } from "@radix-ui/react-separator";
import OrderQR from "./OrderQR";
import OrderActions from "./OrderActions";
import { useState } from "react";
import { Button } from "@/components/shadcn/Button";
import Link from "next/link";
import { TbChevronRight, TbCreditCardPay, TbInfoCircle, TbInfoSmall, TbLoader2, TbPrinter } from "react-icons/tb";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/shadcn/Popover";

const OrderDetails = ({ order }: { order: Order }) => {
    const { toast } = useToast();
    const router = useRouter();

    const [currentOrder, setCurrentOrder] = useState<Order>(order);

    const updateOrder = async () => {
        const order = await getSingleOrder("client", currentOrder.orderCode).catch((e) => {
            console.log(e);
        });
        if (!order) return;

        setCurrentOrder(order);
    };

    const [payingWithPos, setPayingWithPos] = useState<boolean>(false);
    const payWithPos = async (order: Order) => {
        if (payingWithPos) return;
        setPayingWithPos(true);

        const posRes = await sendToPos(order);
        if (!posRes.IsSuccess) {
            toast({ variant: "destructive", title: `خطای پوز : ${posRes.PosResponse?.Message} ${posRes.PosResponse?.Code}` });
            setPayingWithPos(false);
            return;
        }

        const data: any = {
            billTransactionCode: posRes.PosResponse?.TransactionId,
            selectedGateway: `${posRes.TransactionRequest?.PosConfig?.Provider} Pos`,
            status: "ok",
            identifier: posRes.PosResponse.ReferenceNumber,
        };

        const R = await fetch(`/api/bill-transaction/manual-payment/${order.bill?.id}`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(data),
        })
            .then((response) => response)
            .catch((error) => new Response(error, { status: 500, statusText: "Internal Error" }));

        if (R.status >= 400) toast({ title: "خطا", description: R.statusText, variant: "destructive" });

        if (R.status < 300) {
            toast({ title: "پرداخت موفق" });
        }

        await updateOrder();
        setPayingWithPos(false);
    };

    return (
        <>
            <Card className="flex flex-col gap-4 p-3 w-full max-w-screen-md mx-auto">
                <CardHeader className="gap-4">
                    <div className="flex flex-wrap items-start justify-between gap-4 w-full">
                        <div className="flex flex-col gap-2">
                            <CardTitle>
                                سفارش <b dir="ltr">#{order.orderCode}</b>
                            </CardTitle>
                            <CardDescription>
                                {Intl.DateTimeFormat("fa", { dateStyle: "long", timeStyle: "medium" }).format(new Date(order.createdAt))}
                            </CardDescription>
                        </div>
                        <OrderStatus className="" order={currentOrder} />
                    </div>
                    <div className="flex items-center gap-2 max-w-fit">
                        {["new", "processing", "ready"].includes(currentOrder.status) && <small className="opacity-80">تغییر وضعیت به :</small>}
                        <OrderActions order={currentOrder} updateOrder={updateOrder} />
                    </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-start gap-8 md:gap-[10%] w-full">
                        <div className="flex flex-col gap-1">
                            <small className="opacity-80">مشتری</small>
                            <span>{`${order.user.firstName} ${order.user.lastName}`}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <small className="opacity-80">نوع سفارش</small>
                            <OrderType order={order} />
                        </div>
                        {order.userAddress?.address && (
                            <div className="flex flex-col gap-1">
                                <small className="opacity-80">آدرس</small>
                                <span className="text-xs max-w-52">{order.userAddress?.address}</span>
                            </div>
                        )}
                        <OrderQR className="ms-auto" text={`${process.env.NEXT_PUBLIC_URL}/orders/${order.orderCode}`} />
                    </div>
                    <div className="flex flex-wrap items-center gap-8 md:gap-[10%] w-full">
                        <div className="flex flex-col gap-1">
                            <small className="opacity-80">مبلغ کل سفارش</small>
                            <strong>
                                <span className="text-xl">{Intl.NumberFormat("fa").format(order.totalPrice)}</span> <small>تومان</small>
                            </strong>
                        </div>
                        <Popover>
                            <PopoverTrigger>
                                <div className="flex flex-col gap-1">
                                    <small className="flex items-center gap-1 opacity-80">
                                        جمع تخفیفات <TbInfoCircle size="1.1rem" />
                                    </small>
                                    <strong className="text-destructive">
                                        <span className="text-xl">{Intl.NumberFormat("fa").format(order.totalDiscountAmount)}</span> <small>تومان</small>
                                    </strong>
                                </div>
                            </PopoverTrigger>
                            <PopoverContent>
                                <ul className="flex flex-col items-center gap-2">
                                    {order.discountList.map((item, i) => (
                                        <li className="flex items-center justify-between gap-2 w-full" key={i}>
                                            <small>{item.text}</small>
                                            <span className="flex items-center gap-1">
                                                {Intl.NumberFormat("fa").format(item.amount)} <small>تومان</small>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </PopoverContent>
                        </Popover>
                        <div className="flex flex-col gap-1">
                            <small className="opacity-80">مبلغ نهایی</small>
                            <strong>
                                <span className="text-xl">{Intl.NumberFormat("fa").format(order.totalPrice - order.totalDiscountAmount)}</span> <small>تومان</small>
                            </strong>
                        </div>
                    </div>
                    <Separator className="h-[1px] my-3 bg-foreground/10" />
                    <div className="flex flex-col gap-1">
                        <small className="opacity-80">
                            مبلغ قابل پرداخت <small>(با مالیات)</small>
                        </small>
                        <strong className="text-lime-700">
                            <span className="text-3xl">{Intl.NumberFormat("fa").format(order.bill?.payableAmount || 0)}</span> <small>تومان</small>
                        </strong>
                    </div>
                    <Separator className="h-[1px] my-3 bg-foreground/10" />
                    <small className="opacity-80">محتویات سفارش</small>
                    <ul className="flex flex-col gap-2 w-full mt-2">
                        {order.cart.map((cartItem, i) => (
                            <li className="flex flex-col gap-2 bg-muted p-3 rounded-md" key={i}>
                                <div className="flex flex-wrap items-start justify-between gap-2 w-full">
                                    <div className="flex flex-col gap-1">
                                        <b>{cartItem.product.name}</b>
                                        {cartItem.size?.name && <small>{cartItem.size.name}</small>}
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <strong className={`text-sm ${cartItem.product.discountedAmount ? "line-through" : ""}`}>
                                            <span>{Intl.NumberFormat("fa").format(cartItem.product.price)}</span> <small>تومان</small>
                                        </strong>
                                        {!!cartItem.product.discountedAmount && (
                                            <strong className="text-sm -mt-2">
                                                <span>{Intl.NumberFormat("fa").format(cartItem.product.price - (cartItem.product.discountedAmount || 0))}</span>{" "}
                                                <small>تومان</small>
                                            </strong>
                                        )}
                                        <small className="opacity-70">Qty: {cartItem.count}</small>
                                        {cartItem.comboItem && <small className="opacity-70">ایتم کومبو</small>}
                                    </div>
                                </div>
                                {!!cartItem.recipe.length && (
                                    <div className="flex flex-wrap items-center gap-2">
                                        {cartItem.recipe.map((recipe, j) => (
                                            <div className="flex items-center gap-2" key={j}>
                                                <span className="flex items-center gap-2 p-1.5 rounded-lg bg-background">
                                                    {recipe.name} <small className="rounded-md p-1 bg-foreground/10">{recipe.value}</small>
                                                    {!!recipe.count && recipe.count > 0 && <small> : {recipe.count} عدد</small>}
                                                    {recipe.unit}
                                                    <span className="opacity-70">
                                                        ({Intl.NumberFormat("fa").format(recipe.price)}
                                                        <small> تومان {recipe.count}x </small>)
                                                    </span>
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                </CardContent>
                <CardFooter className="flex items-center gap-2 w-full">
                    <Button asChild>
                        <Link href="/orders">
                            <TbChevronRight size="1.2rem" /> بازگشت
                        </Link>
                    </Button>
                    <Button variant="outline" onClick={() => printOrder(order, 1, true).catch(() => {})}>
                        <TbPrinter className="me-1" size="1.2rem" /> پرینت سفارش (با مبلغ)
                    </Button>
                    <Button variant="outline" onClick={() => printOrder(order, 1).catch(() => {})}>
                        <TbPrinter className="me-1" size="1.2rem" /> پرینت سفارش
                    </Button>
                    {currentOrder.status === "pending-payment" && (
                        <Button variant="outline" onClick={() => payWithPos(order).catch(() => {})}>
                            {!payingWithPos ? (
                                <>
                                    <TbCreditCardPay className="me-1" size="1.2rem" /> پرداخت با کارتخوان
                                </>
                            ) : (
                                <TbLoader2 size="1.2rem" />
                            )}
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </>
    );
};

export default OrderDetails;
