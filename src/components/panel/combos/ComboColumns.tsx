"use client";
import { Button } from "@/components/shadcn/Button";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { TbPencil } from "react-icons/tb";
import { Combo, deleteSingleCombo } from "@/requests/combo.fetch";
import DeleteComboDialog from "./DeleteComboDialog";

export const columns: ColumnDef<Combo>[] = [
    {
        id: "name",
        header: "نام",
        cell: ({ row }) => {
            return (
                <div className="flex items-center gap-2">
                    <img className="w-12 object-contain rounded-md" src={row.original.images?.mainImage?.src || ""} alt="" />
                    <span>{row.original.title}</span>
                </div>
            );
        },
    },
    {
        id: "products",
        header: "محصولات",
        cell: ({ row }) => {
            return (
                <div className="flex flex-wrap items-center gap-2">
                    {row.original.products.map((product, i) => (
                        <span className="p-1 px-2 bg-secondary rounded-md" key={i}>{product.product.name}</span>
                    ))}
                </div>
            );
        },
    },
    {
        id: "percent",
        header: "درصد تخفیف",
        cell: ({ row }) => row.original.discountPercent,
    },
    {
        id: "actions",
        header: "عملیات",
        cell: ({ row, table }) => {
            const deleteHandle = async () => {
                await deleteSingleCombo("client", row.original.id);
                table.options.meta?.refresh();
            };
            return (
                <>
                    <div className="flex items-center gap-2 max-w-fit">
                        <Link href={`/combos/${row.original.id}?v=${Date.now()}`}>
                            <Button className="p-2.5 hover:bg-sky-700 group" variant="outline" size="sm">
                                <TbPencil className="text-sky-700 group-hover:text-background" size="1.1rem" />
                            </Button>
                        </Link>
                        <DeleteComboDialog id={row.original.id} rowIndex={row.index} deleteHandle={deleteHandle} />
                    </div>
                </>
            );
        },
    },
];
