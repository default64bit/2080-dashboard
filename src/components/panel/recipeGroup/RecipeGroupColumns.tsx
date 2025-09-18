"use client";
import { Button } from "@/components/shadcn/Button";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { TbPencil } from "react-icons/tb";
import DeleteProductDialog from "./DeleteRecipeGroupDialog";
import { deleteSingleRecipeGroup, RecipeGroup } from "@/requests/recipeGroup.fetch";

export const columns: ColumnDef<RecipeGroup>[] = [
    {
        id: "name",
        header: "نام",
        cell: ({ row }) => {
            return <span>{row.original.name}</span>;
        },
    },
    {
        id: "shownTitle",
        header: "عنوان نمایشی",
        cell: ({ row }) => {
            return <span>{row.original.shownTitle}</span>;
        },
    },
    {
        id: "description",
        header: "توضیحات",
        cell: ({ row }) => {
            return <span>{row.original.description}</span>;
        },
    },
    // {
    //     id: "defaultItem",
    //     header: "ایتم پیشفرض",
    //     cell: ({ row }) => {
    //         return <span>{row.original.defaultItem}</span>;
    //     },
    // },
    {
        id: "actions",
        header: "عملیات",
        cell: ({ row, table }) => {
            const deleteHandle = async () => {
                await deleteSingleRecipeGroup("client", row.original.id);
                table.options.meta?.refresh();
            };
            return (
                <>
                    <div className="flex items-center gap-2 max-w-fit">
                        <Link href={`/recipe-group/${row.original.id}?v=${Date.now()}`}>
                            <Button className="p-2.5 hover:bg-sky-700 group" variant="outline" size="sm">
                                <TbPencil className="text-sky-700 group-hover:text-background" size="1.1rem" />
                            </Button>
                        </Link>
                        <DeleteProductDialog id={row.original.id} rowIndex={row.index} deleteHandle={deleteHandle} />
                    </div>
                </>
            );
        },
    },
];
