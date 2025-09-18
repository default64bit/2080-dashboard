"use client";
import { Button } from "@/components/shadcn/Button";
import { Product, deleteSingleProduct } from "@/requests/product.fetch";
import { ColumnDef, RowData } from "@tanstack/react-table";
import Link from "next/link";
import { TbPencil } from "react-icons/tb";
import DeleteProductDialog from "./DeleteProductDialog";

export const columns: ColumnDef<Product>[] = [
    {
        id: "name",
        header: "نام",
        cell: ({ row }) => {
            return (
                <div className="flex items-center gap-2">
                    <img className="w-12 object-contain rounded-md" src={row.original.images?.mainImage?.src || ""} alt={row.original.name} />
                    <span>{row.original.name}</span>
                </div>
            );
        },
    },
    {
        id: "price",
        header: "قیمت (تومان)",
        cell: ({ row }) => {
            return (
                <>
                    <span>{Intl.NumberFormat().format(Number(row.original.price[0].value))}</span>
                    <i className="text-xs px-1 opacity-65">تومان</i>
                </>
            );
        },
    },
    {
        id: "category",
        header: "دسته",
        cell: ({ row }) => row.original.category.name,
    },
    {
        id: "actions",
        header: "عملیات",
        cell: ({ row, table }) => {
            const deleteHandle = async () => {
                await deleteSingleProduct("client", row.original.id);
                table.options.meta?.refresh();
            };
            return (
                <>
                    <div className="flex items-center gap-2 max-w-fit">
                        <Link href={`/products/${row.original.id}?v=${Date.now()}`}>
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
