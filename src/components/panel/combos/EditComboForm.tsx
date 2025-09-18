"use client";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/shadcn/Form";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/shadcn/Button";
import { Input } from "@/components/shadcn/Input";
import { Checkbox } from "@/components/shadcn/Checkbox";
import { Card } from "@/components/shadcn/Card";
import { signal } from "@preact/signals-react";
import { useSignals } from "@preact/signals-react/runtime";
import { useToast } from "@/components/shadcn/UseToast";
import { TbCup, TbPlus, TbTrash } from "react-icons/tb";
import { ChangeEvent, useEffect, useState } from "react";
import { Separator } from "@/components/shadcn/Seperator";
import { Category } from "@/requests/category.fetch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shadcn/Select";
import { Product } from "@/requests/product.fetch";
import { Size } from "@/requests/size.fetch";
import { Switch } from "@/components/shadcn/Switch";
import { Textarea } from "@/components/shadcn/Textarea";
import { RecipeGroup } from "@/requests/recipeGroup.fetch";
import { Combo } from "@/requests/combo.fetch";
import Image from "next/image";

const formSchema = z.object({
    title: z.string({ required_error: "این فیلد اجباری است" }),
    description: z.string().default(""),
    hidden: z.boolean().default(false),
    addToCart: z.boolean().default(false),

    discountPercent: z.number().default(0),
    selectedProducts: z
        .array(
            z.object({
                product: z.any(),
                size: z.any(),
            }),
        )
        .default([]),
});

const images = signal<{
    mainImageFile: { src: string; file: File | null };
    thumbnailFile: { src: string; file: File | null };
}>({
    mainImageFile: { src: "", file: null },
    thumbnailFile: { src: "", file: null },
});
const selectedProducts = signal<Array<{ product: Product | undefined; size: Size | undefined }>>([]);
const discountPercent = signal<number>(0);
const loading = signal<boolean>(false);

const EditComboForm = ({ sizes, products, combo }: { sizes: Size[]; products: Product[]; combo: Combo }) => {
    useSignals();
    const { toast } = useToast();
    const router = useRouter();
    const productsKeyedById: { [key: string]: Product } = {};
    products.forEach((p, i) => (productsKeyedById[p.id.toString()] = p));

    useEffect(() => {
        images.value.mainImageFile = { src: combo.images.mainImage.src, file: null };
        images.value.thumbnailFile = { src: combo.images.thumbnail.src, file: null };
        selectedProducts.value = combo.products;
        discountPercent.value = combo.discountPercent;
    }, []);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: combo.title,
            description: combo.description,
            hidden: combo.hidden,
            addToCart: combo.addToCart,
            discountPercent: combo.discountPercent,
        },
    });

    const addCombos = () => {
        selectedProducts.value = [...selectedProducts.value, { product: undefined, size: sizes[0] }];
        form.setValue("selectedProducts", selectedProducts.value);
    };
    const deleteCombos = (index: number) => {
        selectedProducts.value.splice(index, 1);
        selectedProducts.value = [...selectedProducts.value];
        form.setValue("selectedProducts", selectedProducts.value);
    };
    const CombosChange = (index: number, key: "product" | "size", value: any) => {
        selectedProducts.value[index][key] = value;
        console.log({ value });
        selectedProducts.value = [...selectedProducts.value];
        form.setValue("selectedProducts", selectedProducts.value);
    };

    const addImage = (event: ChangeEvent<HTMLInputElement>) => {
        if (!event.target.files?.[0]) return;
        images.value = {
            ...images.value,
            [`${event.target.name}File`]: { file: event.target.files?.[0] || null, src: URL.createObjectURL(event.target.files?.[0]) },
        };
    };

    const applyDiscount = (event: ChangeEvent<HTMLInputElement>, onChange: (...event: any[]) => void) => {
        onChange(Number(event.currentTarget.value) || 0);
        discountPercent.value = Number(event.currentTarget.value) || 0;
    };

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        if (loading.value) return;
        loading.value = true;

        const formData = new FormData();
        if (images.value.mainImageFile.file) formData.append("mainImageFile", images.value.mainImageFile.file);
        if (images.value.thumbnailFile.file) formData.append("thumbnailFile", images.value.thumbnailFile.file);
        formData.append("title", values.title);
        formData.append("description", values.description);
        formData.append("hidden", values.hidden.toString());
        formData.append("addToCart", values.addToCart.toString());
        formData.append("discountPercent", values.discountPercent.toString());
        selectedProducts.value.forEach((D) => formData.append("combos[]", JSON.stringify(D)));

        const R = await fetch(`/api/combo/${combo.id}`, { method: "PUT", body: formData })
            .then((response) => response)
            .catch((error) => new Response(error, { status: 500, statusText: "Internal Error" }));

        if (R.status >= 400) toast({ title: "خطا", description: R.statusText, variant: "destructive" });

        if (R.status < 300) {
            toast({ title: "کمبو ویرایش شد" });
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
                            <div className="flex flex-col gap-2">
                                <label>عکس اصلی</label>
                                <div className="relative flex items-center justify-center w-40 h-28 rounded-xl border-2 border-dashed border-opacity-50 group">
                                    {images.value.mainImageFile.src ? (
                                        <Image className="w-full h-full object-contain" src={images.value.mainImageFile.src} fill alt="" />
                                    ) : (
                                        <div className="flex flex-col items-center gap-2">
                                            <TbPlus />
                                            <small className="text-emerald-700">افزودن عکس</small>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 opacity-0">
                                        <input className="absolute inset-0" type="file" accept=".jpg,.jpeg,.png,.webp" onChange={addImage} name="mainImage" />
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <label>عکس داخل منو</label>
                                <div className="relative flex items-center justify-center w-40 h-28 rounded-xl border-2 border-dashed border-opacity-50 group">
                                    {images.value.thumbnailFile.src ? (
                                        <Image className="w-full h-full object-contain" src={images.value.thumbnailFile.src} fill alt="" />
                                    ) : (
                                        <div className="flex flex-col items-center gap-2">
                                            <TbPlus />
                                            <small className="text-emerald-700">افزودن عکس</small>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 opacity-0">
                                        <input className="absolute inset-0" type="file" accept=".jpg,.jpeg,.png,.webp" onChange={addImage} name="thumbnail" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>عنوان</FormLabel>
                                    <FormControl>
                                        <Input placeholder="" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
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
                            name="hidden"
                            render={({ field }) => (
                                <FormItem className="flex items-center gap-2">
                                    <FormControl>
                                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                    </FormControl>
                                    <FormLabel>مخفی کردن کمبو</FormLabel>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="addToCart"
                            render={({ field }) => (
                                <FormItem className="flex items-center gap-2">
                                    <FormControl>
                                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                    </FormControl>
                                    <FormLabel>امکان افزودن به سبد خرید</FormLabel>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Separator />
                        <div className="flex items-center gap-4">
                            <label className="inline-block">محصولات داخل کمبو</label>
                            <Button className="rounded-full aspect-square p-2.5" type="button" size="sm" onClick={addCombos}>
                                <TbPlus size="1.5rem" />
                            </Button>
                        </div>
                        {selectedProducts.value.map((selectedProduct, i) => (
                            <div className="flex items-end gap-2" key={i}>
                                <FormField
                                    control={form.control}
                                    name={`selectedProducts.${i}.product`}
                                    render={({ field }) => (
                                        <FormItem className="w-full grow">
                                            <FormLabel>اسم محتوا</FormLabel>
                                            <Select
                                                defaultValue={selectedProduct.product?.id}
                                                onValueChange={(v) => CombosChange(i, "product", productsKeyedById[v])}
                                            >
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="یک محصول را انتخاب کنید" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {products.map((product, j) => (
                                                        <SelectItem
                                                            className="w-full"
                                                            value={product.id}
                                                            disabled={selectedProducts.value.map((p) => p.product?.id).includes(product.id)}
                                                            key={j}
                                                        >
                                                            <div className="flex items-center gap-2 w-full">
                                                                {!!product.images?.mainImage?.src && (
                                                                    <img
                                                                        className="w-12 object-contain rounded-md"
                                                                        src={product.images?.mainImage?.src || ""}
                                                                        alt=""
                                                                    />
                                                                )}
                                                                <div className="w-32">{product.name}</div>
                                                                <span className="inline-block w-9 text-red-600">{product.hidden ? "مخفی شده" : ""}</span>
                                                                <ul className="flex items-center gap-1">
                                                                    {product.stock.map((stock, k) => (
                                                                        <li className="p-1 px-2 bg-secondary" key={k}>
                                                                            {stock.value}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <div className="flex flex-wrap items-center justify-start gap-4 mb-1 shrink-0">
                                    {sizes.map((size, j) => (
                                        <FormField
                                            key={j}
                                            control={form.control}
                                            name={`selectedProducts.${i}.size`}
                                            render={({ field }) => (
                                                <FormItem className="flex items-center gap-2 bg-muted p-2 rounded-lg max-w-fit">
                                                    <FormControl>
                                                        <Checkbox
                                                            checked={selectedProducts.value[i].size?.id === size.id}
                                                            onCheckedChange={(v) => CombosChange(i, "size", !!v ? size : undefined)}
                                                        />
                                                    </FormControl>
                                                    <FormLabel className="flex items-center gap-0.5 !m-0">
                                                        <TbCup className="opacity-75" size="1.1rem" /> {size.name}
                                                    </FormLabel>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    ))}
                                </div>
                                <Button className="aspect-square p-2.5" type="button" variant="destructive" onClick={() => deleteCombos(i)}>
                                    <TbTrash size="1.5rem" />
                                </Button>
                            </div>
                        ))}

                        <div className="flex flex-wrap items-end gap-4 w-full">
                            <FormField
                                control={form.control}
                                name="discountPercent"
                                render={({ field }) => (
                                    <FormItem className="max-w-screen-sm">
                                        <FormLabel>درصد تخفیف</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                type="number"
                                                placeholder="میزان تخفیف، به طور مثال 20%"
                                                onChange={(e) => applyDiscount(e, field.onChange)}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="flex items-center gap-1">
                                <span>قیمت کل محصولات انتخابی:</span>
                                <b className="text-xl">
                                    {Intl.NumberFormat().format(
                                        Math.ceil(
                                            selectedProducts.value.reduce(
                                                (price, v) => price + (Number(v.product?.price[(v.size?.order || 0) - 1]?.value) || 0),
                                                0,
                                            ) *
                                                ((discountPercent.value || 0) / 100),
                                        ),
                                    )}
                                </b>
                                <span className="text-sm opacity-75">تومان</span>
                            </div>
                        </div>
                        <Separator />
                        <Button type="submit">ویرایش کمبو</Button>
                    </form>
                </Form>
            </Card>
        </>
    );
};

export default EditComboForm;
