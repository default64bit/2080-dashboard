"use client";
import { Button } from "@/components/shadcn/Button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/shadcn/Dialog";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/shadcn/InputOTP";
import { Order, getSingleOrder } from "@/requests/order.fetch";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { TbSearch } from "react-icons/tb";

const OrderSearchDialog = () => {
    const router = useRouter();

    const [code, setCode] = useState<string>("");
    const [error, setError] = useState<string | undefined>("");
    const [loading, setLoading] = useState<boolean>(false);

    const search = async () => {
        if (loading) return;
        setLoading(true);

        const searchableCode = code.slice(0, 5) + "_" + code.slice(5);
        const order: Order | undefined = await getSingleOrder("client", searchableCode).catch((e) => undefined);
        setLoading(false);
        if (!order) {
            setError("سفارش پیدا نشد");
            return;
        }

        router.push(`/orders/${searchableCode}`);
    };

    return (
        <>
            <Dialog>
                <DialogTrigger asChild>
                    <Button className="flex items-center gap-2">
                        <TbSearch />
                        جستجو سفارش
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>جستجو از طریق کد سفارش</DialogTitle>
                    </DialogHeader>
                    <div className="flex items-center justify-center gap-2 p-4 w-full" dir="ltr">
                        <InputOTP maxLength={9} value={code} onChange={(c) => setCode(c)}>
                            <InputOTPGroup>
                                <InputOTPSlot index={0} />
                                <InputOTPSlot index={1} />
                                <InputOTPSlot index={2} />
                                <InputOTPSlot index={3} />
                                <InputOTPSlot index={4} />
                            </InputOTPGroup>
                            <InputOTPSeparator />
                            <InputOTPGroup>
                                <InputOTPSlot index={5} />
                                <InputOTPSlot index={6} />
                                <InputOTPSlot index={7} />
                                <InputOTPSlot index={8} />
                            </InputOTPGroup>
                        </InputOTP>
                    </div>
                    <DialogFooter className="flex !flex-col gap-2">
                        {!!error && <span className="text-destructive">{error}</span>}
                        <Button className="flex items-center gap-2 w-full" type="button" onClick={search}>
                            جستجو
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default OrderSearchDialog;
