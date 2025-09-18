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
import { Separator } from "@/components/shadcn/Seperator";
import { Textarea } from "@/components/shadcn/Textarea";
import { RecipeItem } from "@/requests/recipeItem.fetch";

const formSchema = z.object({
    name: z.string({ required_error: "این فیلد اجباری است" }),
    description: z.string().default(""),
});

const loading = signal<boolean>(false);

const EditRecipeItemForm = ({ recipeItem }: { recipeItem: RecipeItem }) => {
    useSignals();
    const { toast } = useToast();
    const router = useRouter();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: recipeItem.name,
            description: recipeItem.description,
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        if (loading.value) return;
        loading.value = true;

        const R = await fetch(`/api/recipe-item/${recipeItem.id}`, {
            method: "PUT",
            body: JSON.stringify(values),
            headers: { "content-type": "application/json" },
        })
            .then((response) => response)
            .catch((error) => new Response(error, { status: 500, statusText: "Internal Error" }));

        if (R.status >= 400) toast({ title: "خطا", description: R.statusText, variant: "destructive" });

        if (R.status < 300) {
            toast({ title: "ایتم ویرایش شد" });
            router.back();
        }

        loading.value = false;
    };

    return (
        <>
            <Card className="flex flex-col gap-4 p-6 w-full max-w-screen-lg mx-auto">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>نام ایتم</FormLabel>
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
                        <Separator />
                        <Button type="submit">ویرایش ایتم محتویات</Button>
                    </form>
                </Form>
            </Card>
        </>
    );
};

export default EditRecipeItemForm;
