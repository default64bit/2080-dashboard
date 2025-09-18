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
import { TbPlus, TbTrash } from "react-icons/tb";
import { ChangeEvent, useEffect, useState } from "react";
import { Separator } from "@/components/shadcn/Seperator";
import { Category } from "@/requests/category.fetch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shadcn/Select";
import { Product } from "@/requests/product.fetch";
import { Size } from "@/requests/size.fetch";
import { Switch } from "@/components/shadcn/Switch";
import { Textarea } from "@/components/shadcn/Textarea";
import { RecipeGroup } from "@/requests/recipeGroup.fetch";

const formSchema = z.object({
    name: z.string({ required_error: "این فیلد اجباری است" }),
    description: z.string().default(""),
    slug: z.string({ required_error: "این فیلد اجباری است" }),
    hidden: z.boolean().default(false),
    addToCart: z.boolean().default(false),

    singleSize: z.boolean().default(false),
    price: z.array(z.string({ required_error: "این فیلد اجباری است" })),
    stock: z.array(z.string({ required_error: "این فیلد اجباری است" })),
    calories: z.array(z.string({ required_error: "این فیلد اجباری است" })),

    recipeGroups: z.array(z.string()).default([]),

    // branchIDs
    category: z.string({ required_error: "این فیلد اجباری است" }),
});

const images = signal<{
    mainImageFile: { src: string; file: File | null };
    menuImageFile: { src: string; file: File | null };
}>({
    mainImageFile: { src: "", file: null },
    menuImageFile: { src: "", file: null },
});
const selectedRecipeGroups = signal<Array<string>>([]);
const sizeHiddenStates = signal<Array<{ size: string; hidden: boolean }>>([]);
const loading = signal<boolean>(false);

const EditProductForm = ({ sizes, categories, recipeGroups, product }: { sizes: Size[]; categories: Category[]; recipeGroups: RecipeGroup[]; product: Product }) => {
    useSignals();
    const { toast } = useToast();
    const router = useRouter();

    useEffect(() => {
        images.value.mainImageFile = { src: product.images.mainImage.src, file: null };
        images.value.menuImageFile = { src: product.images.menuImage.src, file: null };
        selectedRecipeGroups.value = product.recipeGroups;

        sizeHiddenStates.value = sizes.map((item) => ({ size: item.id, hidden: true }));
        if (product.sizeHiddenStates) sizeHiddenStates.value = product.sizeHiddenStates;

        toggleSingleSize(product.singleSize, () => {});
    }, []);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: product.name,
            description: product.description,
            slug: product.slug,
            hidden: product.hidden,
            addToCart: product.addToCart,
            singleSize: product.singleSize,
            price: product.price.map((price) => price.value.toString()),
            stock: product.stock.map((stock) => stock.value.toString()),
            calories: product.calories.map((calories) => calories.value.toString()),
            category: product.category.id,
            recipeGroups: product.recipeGroups || [],
        },
    });
    form.setValue("recipeGroups", product.recipeGroups || []);

    const [selectedSizes, setSelectedSizes] = useState<Size[]>(sizes);
    const toggleSingleSize = (state: boolean, onChange: Function) => {
        onChange(state);
        if (state === true) setSelectedSizes([{ id: "", icon: "", name: "", slug: "", volume: "", order: 1 }]);
        else setSelectedSizes(sizes);
    };

    const addRecipeGroup = () => {
        selectedRecipeGroups.value = [...selectedRecipeGroups.value, ""];
        form.setValue("recipeGroups", selectedRecipeGroups.value);
    };
    const deleteRecipeGroup = (index: number) => {
        selectedRecipeGroups.value.splice(index, 1);
        selectedRecipeGroups.value = [...selectedRecipeGroups.value];
        form.setValue("recipeGroups", selectedRecipeGroups.value);
    };
    const RecipeGroupChange = (index: number, value: string) => {
        if (!value) return;
        selectedRecipeGroups.value[index] = value;
        selectedRecipeGroups.value = [...selectedRecipeGroups.value];
        form.setValue("recipeGroups", selectedRecipeGroups.value);
    };

    const addImage = (event: ChangeEvent<HTMLInputElement>) => {
        if (!event.target.files?.[0]) return;
        images.value = {
            ...images.value,
            [`${event.target.name}File`]: { file: event.target.files?.[0] || null, src: URL.createObjectURL(event.target.files?.[0]) },
        };
    };

    const toggleSizeHiddenState = (state: boolean, index: number, sizeID: string) => {
        sizeHiddenStates.value[index] = { size: sizeID, hidden: state };
        sizeHiddenStates.value = [...sizeHiddenStates.value];
    };

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        if (loading.value) return;
        loading.value = true;

        const sizeIds = sizes.map((size) => size.id);

        const formData = new FormData();
        if (images.value.mainImageFile.file) formData.append("mainImageFile", images.value.mainImageFile.file);
        if (images.value.menuImageFile.file) formData.append("menuImageFile", images.value.menuImageFile.file);
        formData.append("name", values.name);
        formData.append("description", values.description);
        formData.append("slug", values.slug);
        formData.append("hidden", values.hidden.toString());
        formData.append("addToCart", values.addToCart.toString());
        formData.append("category", values.category);
        formData.append("singleSize", values.singleSize.toString());
        sizeIds.forEach((D) => formData.append("sizeIds[]", D));
        values.price.forEach((D) => formData.append("price[]", D));
        values.stock.forEach((D) => formData.append("stock[]", D));
        values.calories.forEach((D) => formData.append("calories[]", D));
        selectedRecipeGroups.value.forEach((D) => {
            if (!D) return;
            formData.append("recipeGroups[]", D);
        });
        sizeHiddenStates.value.forEach((D) => formData.append("sizeHiddenStates[]", JSON.stringify(D || {})));

        const R = await fetch(`/api/product/${product.id}`, { method: "PUT", body: formData })
            .then((response) => response)
            .catch((error) => new Response(error, { status: 500, statusText: "Internal Error" }));

        if (R.status >= 400) toast({ title: "خطا", description: R.statusText, variant: "destructive" });

        if (R.status < 300) {
            toast({ title: "محصول ویرایش شد" });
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
                                        <img className="w-full h-full object-contain" src={images.value.mainImageFile.src} alt="" />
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
                                    {images.value.menuImageFile.src ? (
                                        <img className="w-full h-full object-contain" src={images.value.menuImageFile.src} alt="" />
                                    ) : (
                                        <div className="flex flex-col items-center gap-2">
                                            <TbPlus />
                                            <small className="text-emerald-700">افزودن عکس</small>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 opacity-0">
                                        <input className="absolute inset-0" type="file" accept=".jpg,.jpeg,.png,.webp" onChange={addImage} name="menuImage" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-4 w-full">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>نام محصول</FormLabel>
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
                                        <FormDescription>برای استفاده در url</FormDescription>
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
                            name="hidden"
                            render={({ field }) => (
                                <FormItem className="flex items-center gap-2">
                                    <FormControl>
                                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                    </FormControl>
                                    <FormLabel>مخفی کردن محصول</FormLabel>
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
                        <FormField
                            control={form.control}
                            name="category"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>دسته بندی محصول</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="دسته بندی محصول" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {categories.map((category) => (
                                                <SelectItem value={category.id} key={category.id}>
                                                    {category.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Separator />
                        <FormField
                            control={form.control}
                            name="singleSize"
                            render={({ field }) => (
                                <FormItem>
                                    <div className="flex items-center gap-2">
                                        <FormLabel>چند سایز</FormLabel>
                                        <FormControl>
                                            <Switch checked={field.value} onCheckedChange={(state) => toggleSingleSize(state, field.onChange)} />
                                        </FormControl>
                                        <FormLabel>تک سایز</FormLabel>
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        {!form.getValues().singleSize && (
                            <div className="flex gap-2 w-full">
                                {selectedSizes.map((size, i) => (
                                    <div className="flex items-center gap-1 w-full" key={i}>
                                        <span>{size.name && `برای سایز ${size.name}`}</span>
                                        <Switch
                                            className="scale-75"
                                            checked={sizeHiddenStates.value[i]?.hidden}
                                            onCheckedChange={(state) => toggleSizeHiddenState(state, i, size.id)}
                                        />
                                        <span className="h-1 bg-foreground/15 grow"></span>
                                    </div>
                                ))}
                            </div>
                        )}
                        <div className="flex flex-col gap-2">
                            <label>
                                قیمت محصول <i className="text-xs">(به تومان)</i>
                            </label>
                            <div className="flex flex-wrap gap-2 w-full">
                                {selectedSizes.map((size, i) => (
                                    <FormField
                                        key={size.id}
                                        control={form.control}
                                        name={`price.${i}`}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input placeholder="" {...field} />
                                                </FormControl>
                                                {size.name && <FormDescription>{`برای سایز ${size.name}`}</FormDescription>}
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label>تعداد محصول</label>
                            <div className="flex flex-wrap gap-2 w-full">
                                {selectedSizes.map((size, i) => (
                                    <FormField
                                        key={size.id}
                                        control={form.control}
                                        name={`stock.${i}`}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input placeholder="" {...field} />
                                                </FormControl>
                                                {size.name && <FormDescription>{`برای سایز ${size.name}`}</FormDescription>}
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label>کالری محصول</label>
                            <div className="flex flex-wrap gap-2 w-full">
                                {selectedSizes.map((size, i) => (
                                    <FormField
                                        key={size.id}
                                        control={form.control}
                                        name={`calories.${i}`}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormControl>
                                                    <Input placeholder="" {...field} />
                                                </FormControl>
                                                {size.name && <FormDescription>{`برای سایز ${size.name}`}</FormDescription>}
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                ))}
                            </div>
                        </div>
                        <Separator />
                        <div className="flex items-center gap-4">
                            <label className="inline-block">محتویات محصول</label>
                            <Button className="h-10 rounded-full aspect-square p-0.5" type="button" size="sm" onClick={addRecipeGroup}>
                                <TbPlus size="1.5rem" />
                            </Button>
                        </div>
                        {selectedRecipeGroups.value.map((selectedRecipeGroup, i) => (
                            <div className="flex items-end gap-2" key={i}>
                                <FormField
                                    control={form.control}
                                    name={`recipeGroups.${i}`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>اسم محتوا</FormLabel>
                                            <Select onValueChange={(v) => RecipeGroupChange(i, v)} value={selectedRecipeGroup}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="یک گروه محتویات انتخاب کنید" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {recipeGroups.map((recipeGroup, j) => (
                                                        <SelectItem key={j} value={recipeGroup.id} disabled={selectedRecipeGroups.value.includes(recipeGroup.id)}>
                                                            {recipeGroup.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button className="aspect-square p-2.5" type="button" variant="destructive" onClick={() => deleteRecipeGroup(i)}>
                                    <TbTrash size="1.5rem" />
                                </Button>
                            </div>
                        ))}
                        <Separator />
                        <Button type="submit">ویرایش محصول</Button>
                    </form>
                </Form>
            </Card>
        </>
    );
};

export default EditProductForm;
