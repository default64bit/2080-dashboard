"use client";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/shadcn/Form";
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
import { TbPlus, TbTrash } from "react-icons/tb";
import { useEffect } from "react";
import { Separator } from "@/components/shadcn/Seperator";
import { Textarea } from "@/components/shadcn/Textarea";
import { RecipeGroup } from "@/requests/recipeGroup.fetch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shadcn/Select";
import { RecipeItem } from "@/requests/recipeItem.fetch";
import { PaginatedResponse } from "@/interfaces/request.interface";

const formSchema = z.object({
    name: z.string({ required_error: "این فیلد اجباری است" }),
    shownTitle: z.string({ required_error: "این فیلد اجباری است" }),
    description: z.string().default(""),
    unit: z.string({ required_error: "این فیلد اجباری است" }).default("none"),

    defaultItem: z.string(),
    maxNumber: z.string(),
    minNumber: z.string(),

    items: z.array(z.object({ itemId: z.string(), name: z.string(), price: z.any() })).default([]),
});

const items = signal<Array<{ itemId: string; name: string; price: number }>>([]);
const loading = signal<boolean>(false);

const EditRecipeGroupForm = ({ recipeGroup, recipeItems }: { recipeGroup: RecipeGroup; recipeItems: PaginatedResponse<RecipeItem> }) => {
    useSignals();
    const { toast } = useToast();
    const router = useRouter();

    useEffect(() => {
        items.value = recipeGroup.items;
    }, []);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: recipeGroup.name,
            shownTitle: recipeGroup.shownTitle,
            description: recipeGroup.description,
            unit: recipeGroup.unit,
            defaultItem: recipeGroup.defaultItem,
            maxNumber: recipeGroup.maxNumber.toString(),
            minNumber: recipeGroup.minNumber.toString(),
            items: recipeGroup.items,
        },
    });

    const addItem = () => {
        items.value = [...items.value, { itemId: "", name: "", price: 0 }];
        form.setValue("items", items.value);
    };
    const deleteItem = (index: number) => {
        items.value.splice(index, 1);
        items.value = [...items.value];
        form.setValue("items", items.value);
    };
    const itemsInputChange = (index: number, key: "name" | "price", value: any) => {
        if (key === "name") {
            const valueSeperated = value.split("_");
            items.value[index]["itemId"] = valueSeperated[0];
            items.value[index]["name"] = valueSeperated[1];
        }
        if (key == "price") items.value[index]["price"] = Number(value);

        items.value = [...items.value];
        form.setValue("items", items.value);
    };

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        if (loading.value) return;
        loading.value = true;

        values.items = items.value;

        const R = await fetch(`/api/recipe-group/${recipeGroup.id}`, {
            method: "PUT",
            body: JSON.stringify(values),
            headers: { "content-type": "application/json" },
        })
            .then((response) => response)
            .catch((error) => new Response(error, { status: 500, statusText: "Internal Error" }));

        if (R.status >= 400) toast({ title: "خطا", description: R.statusText, variant: "destructive" });

        if (R.status < 300) {
            toast({ title: "گروه ویرایش شد" });
            router.back();
        }

        loading.value = false;
    };

    return (
        <>
            <Card className="flex flex-col gap-4 p-6 w-full max-w-screen-lg mx-auto">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <div className="flex flex-wrap items-center gap-2 w-full">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>نام گروه</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="shownTitle"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>عنوان نمایشی در وبسایت</FormLabel>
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
                            name="description"
                            render={({ field }) => (
                                <FormItem className="">
                                    <FormLabel>توضیحات</FormLabel>
                                    <FormControl>
                                        <Textarea {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name={`unit`}
                            render={({ field }) => (
                                <FormItem className="w-full grow">
                                    <FormLabel>واحد</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value || "none"} defaultValue="none">
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="یک واحد انتخاب کنید" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="none">بدون واحد</SelectItem>
                                            <SelectItem value="shot">شات</SelectItem>
                                            <SelectItem value="pump">پامپ</SelectItem>
                                            <SelectItem value="gram">گرم</SelectItem>
                                            <SelectItem value="scope">اسکوپ</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex items-center gap-2 w-full">
                            <FormField
                                control={form.control}
                                name="minNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Min</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="" {...field} />
                                        </FormControl>
                                        <FormDescription>حداقل میزان انتخابی کاربر</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="maxNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Max</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="" {...field} />
                                        </FormControl>
                                        <FormDescription>حداکثر میزان انتخابی کاربر</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <Separator />
                        <div className="flex items-center gap-4">
                            <label className="inline-block">لیست محتویات</label>
                            <Button className="rounded-full aspect-square p-2.5" type="button" size="sm" onClick={addItem}>
                                <TbPlus size="1.5rem" />
                            </Button>
                        </div>
                        {items.value.map((items, i) => (
                            <div className="flex items-end gap-2" key={i}>
                                <FormField
                                    control={form.control}
                                    name={`items.${i}.name`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>اسم محتوا</FormLabel>
                                            {/* <FormControl>
                                                <Input onChange={(e) => itemsInputChange(i, "name", e.target.value)} value={items.name} />
                                            </FormControl> */}
                                            <Select onValueChange={(v) => itemsInputChange(i, "name", v)} value={`${items.itemId}_${items.name}`}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="یک ایتم انتخاب کنید" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {recipeItems.records.map((item) => (
                                                        <SelectItem value={`${item.id}_${item.name}`}>{item.name}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name={`items.${i}.price`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>قیمت</FormLabel>
                                            <FormControl>
                                                <Input type="number" onChange={(e) => itemsInputChange(i, "price", e.target.value)} value={items.price} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button className="aspect-square p-2.5" type="button" variant="destructive" onClick={() => deleteItem(i)}>
                                    <TbTrash size="1.5rem" />
                                </Button>
                            </div>
                        ))}
                        {/* <FormField
                            control={form.control}
                            name="defaultItem"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>مقدار پیشفرض لیست</FormLabel>
                                    <FormControl>
                                        <Input placeholder="" {...field} />
                                    </FormControl>
                                    <FormDescription>کدام ایتم از لیست به عنوان پیشفرض انتخاب شود</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        /> */}
                        <Separator />
                        <Button type="submit">ویرایش گروه محتویات</Button>
                    </form>
                </Form>
            </Card>
        </>
    );
};

export default EditRecipeGroupForm;
