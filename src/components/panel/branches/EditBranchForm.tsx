"use client";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/shadcn/Form";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/shadcn/Button";
import { Input } from "@/components/shadcn/Input";
import { Card } from "@/components/shadcn/Card";
import { signal } from "@preact/signals-react";
import { useSignals } from "@preact/signals-react/runtime";
import { useToast } from "@/components/shadcn/UseToast";
import { Separator } from "@/components/shadcn/Seperator";
import { Branch } from "@/requests/branch.fetch";
import { Checkbox } from "@/components/shadcn/Checkbox";
import { TbBasket, TbCup, TbPackageExport, TbTruckDelivery } from "react-icons/tb";
import { useEffect, useState } from "react";
import MapElement from "@/components/Map";

const formSchema = z.object({
    name: z.string({ required_error: "این فیلد اجباری است" }),
    slug: z.string({ required_error: "این فیلد اجباری است" }),
    startTime: z.string({ required_error: "این فیلد اجباری است" }),
    endTime: z.string({ required_error: "این فیلد اجباری است" }),
    hidden: z.boolean(),
    address: z.string({ required_error: "این فیلد اجباری است" }),
    tellphone: z.string({ required_error: "این فیلد اجباری است" }),
    orderableTypes: z.array(z.enum(["dine-in", "take-away", "delivery", "branch-locals-delivery"])),
});

const orderableTypes = signal<Branch["orderableTypes"]>([]);
const loading = signal<boolean>(false);

const EditBranchForm = ({ branch }: { branch: Branch }) => {
    useSignals();
    const { toast } = useToast();
    const router = useRouter();
    const [mapCenter, setMapCenter] = useState<[number, number, number]>([35.7665394, 51.4749824, 14]);

    useEffect(() => {
        orderableTypes.value = branch.orderableTypes;
        setMapCenter([branch.location?.lat, branch.location?.lng, branch.location?.z]);
        // navigator.geolocation.getCurrentPosition((position) => {
        //     console.log({ position });
        // });
    }, []);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: branch.name,
            slug: branch.slug,
            hidden: branch.hidden,
            address: branch.address,
            tellphone: branch.tellphone,
            orderableTypes: branch.orderableTypes,
            startTime: branch.startTime,
            endTime: branch.endTime,
        },
    });

    useEffect(() => {
        if (form.getValues().address) return;
        const t = setTimeout(() => {
            fetch(`https://api.neshan.org/v5/reverse?lat=${mapCenter[0]}&lng=${mapCenter[1]}`, {
                method: "GET",
                headers: { "Api-Key": process.env.NEXT_PUBLIC_NESHAN_SERVICE_API_KEY || "" },
            }).then(async (response) => {
                if (!response.ok) return;
                const data = (await response.json()) || {};
                form.setValue("address", data.formatted_address);
            });
        }, 2_000);
        return () => {
            clearTimeout(t);
        };
    }, [mapCenter]);

    const orderableTypesChange = (orderableType: "dine-in" | "take-away" | "delivery" | "branch-locals-delivery", state: boolean) => {
        let newOrderableTypes = [...orderableTypes.value];

        if (state) newOrderableTypes.push(orderableType);
        else newOrderableTypes = newOrderableTypes.filter((t) => t !== orderableType);

        orderableTypes.value = newOrderableTypes;
    };

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        if (loading.value) return;
        loading.value = true;

        const body = { ...values, orderableTypes: orderableTypes.value, location: mapCenter };

        const R = await fetch(`/api/branch/${branch.id}`, {
            method: "PUT",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(body),
        })
            .then((response) => response)
            .catch((error) => new Response(error, { status: 500, statusText: "Internal Error" }));

        if (R.status >= 400) {
            const err = await R.json();
            toast({ title: "خطا", description: err.message?.[0] || R.statusText, variant: "destructive" });
        }

        if (R.status < 300) {
            toast({ title: "شعبه ویرایش شد" });
            router.back();
        }

        loading.value = false;
    };

    return (
        <>
            <Card className="flex flex-col gap-4 p-6 w-full max-w-screen-lg mx-auto">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <div className="flex flex-wrap gap-4 w-full">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>اسم شعبه</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="slug"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>اسلاگ</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="flex flex-wrap gap-4 w-full">
                            <FormField
                                control={form.control}
                                name="startTime"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>ساعت شروع</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" {...field} type="time" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="endTime"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>ساعت پایان</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" {...field} type="time" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <MapElement mapCenter={[branch.location.lat, branch.location.lng, branch.location.z]} setMapCenter={setMapCenter} />
                        <div className="flex flex-wrap gap-4 w-full">
                            <FormField
                                control={form.control}
                                name="address"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>آدرس</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="tellphone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>شماره تماس</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="hidden"
                            render={({ field }) => (
                                <FormItem className="flex items-center gap-2">
                                    <FormControl>
                                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                    </FormControl>
                                    <FormLabel>مخفی کردن شعبه</FormLabel>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex flex-wrap items-center justify-start gap-4 w-full">
                            <FormLabel>نوع سفارش گیری:</FormLabel>
                            <FormField
                                control={form.control}
                                name="orderableTypes"
                                render={({ field }) => (
                                    <FormItem className="flex items-center gap-2 bg-muted p-2 rounded-lg max-w-fit">
                                        <FormControl>
                                            <Checkbox
                                                checked={orderableTypes.value.includes("dine-in")}
                                                onCheckedChange={(e) => orderableTypesChange("dine-in", !!e)}
                                            />
                                        </FormControl>
                                        <FormLabel className="flex items-center gap-0.5 !m-0">
                                            <TbCup className="opacity-75" size="1.1rem" /> درمحل
                                        </FormLabel>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="orderableTypes"
                                render={({ field }) => (
                                    <FormItem className="flex items-center gap-2 bg-muted p-2 rounded-lg max-w-fit">
                                        <FormControl>
                                            <Checkbox
                                                checked={orderableTypes.value.includes("take-away")}
                                                onCheckedChange={(e) => orderableTypesChange("take-away", !!e)}
                                            />
                                        </FormControl>
                                        <FormLabel className="flex items-center gap-0.5 !m-0">
                                            <TbPackageExport className="opacity-75" size="1.1rem" /> بیرون بر
                                        </FormLabel>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="orderableTypes"
                                render={({ field }) => (
                                    <FormItem className="flex items-center gap-2 bg-muted p-2 rounded-lg max-w-fit">
                                        <FormControl>
                                            <Checkbox
                                                checked={orderableTypes.value.includes("delivery")}
                                                onCheckedChange={(e) => orderableTypesChange("delivery", !!e)}
                                            />
                                        </FormControl>
                                        <FormLabel className="flex items-center gap-0.5 !m-0">
                                            <TbTruckDelivery className="opacity-75" size="1.1rem" /> دلیوری
                                        </FormLabel>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="orderableTypes"
                                render={({ field }) => (
                                    <FormItem className="flex items-center gap-2 bg-muted p-2 rounded-lg max-w-fit">
                                        <FormControl>
                                            <Checkbox
                                                checked={orderableTypes.value.includes("branch-locals-delivery")}
                                                onCheckedChange={(e) => orderableTypesChange("branch-locals-delivery", !!e)}
                                            />
                                        </FormControl>
                                        <FormLabel className="flex items-center gap-0.5 !m-0">
                                            <TbBasket className="opacity-75" size="1.1rem" /> داخل محدوده شعبه
                                        </FormLabel>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <Separator />
                        <Button type="submit">ویرایش شعبه</Button>
                    </form>
                </Form>
            </Card>
        </>
    );
};

export default EditBranchForm;
