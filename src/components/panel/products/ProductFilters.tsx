"use client";
import { Input } from "@/components/shadcn/Input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/shadcn/Select";
import { ProductQueryContext } from "@/providers/ProductQueryContext.provider";
import { Category } from "@/requests/category.fetch";
import { KeyboardEvent, useContext } from "react";

const ProductFilters = ({ categories }: { categories: Category[] }) => {
    const productQuery = useContext(ProductQueryContext);

    const onSearchQueryEnter = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key !== "Enter") return;
        productQuery.dispatch({ type: "setExtraQueries", extraListingQueries: { ...productQuery.value, searchQuery: event.currentTarget.value } });
    };
    const onCategoryFilterChange = (value: string) => {
        productQuery.dispatch({ type: "setExtraQueries", extraListingQueries: { ...productQuery.value, categoryFilter: value } });
    };

    return (
        <>
            <Input className="min-w-64" placeholder="جستجو..." onKeyDown={onSearchQueryEnter} />
            <Select onValueChange={onCategoryFilterChange} defaultValue="all">
                <SelectTrigger>
                    <SelectValue placeholder="دسته بندی محصول" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">همه</SelectItem>
                    {categories.map((category) => (
                        <SelectItem value={category.id} key={category.id}>
                            {category.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </>
    );
};

export default ProductFilters;
