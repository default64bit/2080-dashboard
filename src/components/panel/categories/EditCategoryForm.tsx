"use client";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/shadcn/Form";
import { useSearchParams, useRouter } from "next/navigation";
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
import { Category } from "@/requests/category.fetch";
import { TbPlus } from "react-icons/tb";
import { ChangeEvent, useEffect } from "react";

const formSchema = z.object({
    name: z.string().min(1, "این فیلد اجباری است"),
    slug: z.string().min(1, "این فیلد اجباری است").max(100, "اسلاگ باید حداکثر 100 کاراکتر باشد"),
    hidden: z.boolean().default(false),
});

const image = signal<{ src: string; file: File | null }>({ src: "", file: null });
const editing = signal<boolean>(false);

const EditCategoryForm = ({ category, categoryId }: { category: Category; categoryId: string }) => {
    useSignals();
    const { toast } = useToast();
    const searchParams = useSearchParams();
    const router = useRouter();

    const parentId = searchParams.get("parent");

    useEffect(() => {
        image.value = { src: category.image?.src || "", file: null };
    }, [category.image]);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: category.name,
            slug: category.slug,
            hidden: category.hidden,
        },
    });

    const addImage = (event: ChangeEvent<HTMLInputElement>) => {
        if (!event.target.files?.[0]) return;
        image.value = { file: event.target.files?.[0] || null, src: URL.createObjectURL(event.target.files?.[0]) };
    };

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        if (editing.value) return;
        editing.value = true;

        const formData = new FormData();
        if (image.value.file) formData.append("image", image.value.file);
        if (parentId) formData.append("parentId", parentId);
        formData.append("name", values.name);
        formData.append("slug", values.slug);
        formData.append("hidden", values.hidden.toString());

        const R = await fetch(`/api/category/${categoryId}`, { method: "PUT", body: formData })
            .then((response) => response)
            .catch((error) => new Response(error, { status: 500, statusText: "Internal Error" }));

        if (R.status >= 400) toast({ title: "خطا", description: R.statusText, variant: "destructive" });

        if (R.status < 300) {
            toast({ title: "دسته بندی ویرایش شد" });
            router.back();
        }

        editing.value = false;
    };

    return (
        <>
            <Card className="flex flex-col gap-4 p-6 w-full max-w-screen-lg mx-auto">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <div className="flex flex-col gap-2">
                            <label>عکس دسته بندی</label>
                            <div className="relative flex items-center justify-center w-40 h-28 rounded-xl border-2 border-dashed border-opacity-50 group">
                                {image.value.src ? (
                                    <img className="w-full h-full object-contain" src={image.value.src} alt="" />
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
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>نام دسته بندی</FormLabel>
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
                        <FormField
                            control={form.control}
                            name="hidden"
                            render={({ field }) => (
                                <FormItem className="flex items-center gap-2">
                                    <FormControl>
                                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                    </FormControl>
                                    <FormLabel>مخفی کردن دسته بندی</FormLabel>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit">ویرایش دسته بندی</Button>
                    </form>
                </Form>
            </Card>
        </>
    );
};

export default EditCategoryForm;
