"use client";
import { Category } from "@/requests/category.fetch";
import { Product, reorderProducts } from "@/requests/product.fetch";
import { Reorder } from "framer-motion";
import { PointerEvent, useState } from "react";
import CategoryProductItem from "./CategoryProductItem";

const CategoryProductList = ({ category }: { category: Category }) => {
    const [productList, setList] = useState(category.products);
    const [readyToReorder, setReadyToReorder] = useState(false);

    const reprioritize = (pList: Product[]) => {
        return pList.map((product, i) => {
            product.priority = i;
            return product;
        });
    };

    const onReorder = (pList: Product[]) => {
        setList(reprioritize(pList));
        setReadyToReorder(true);
    };

    const onPointerUp = async (onPointerUp: PointerEvent) => {
        if (!readyToReorder) return;
        setReadyToReorder(false);
        await reorderProducts(productList)
            .then(() => {
                // TODO : make toast to inform user order updated
            })
            .catch((e) => {
                // TODO : make toast to inform user order did not update
            });
    };

    return (
        <>
            {productList.length > 0 ? (
                <Reorder.Group className="flex flex-col gap-2 w-full" axis="y" values={productList} onReorder={onReorder} onPointerUp={onPointerUp}>
                    {productList.map((product, i) => (
                        <CategoryProductItem product={product} key={product.id} />
                    ))}
                </Reorder.Group>
            ) : (
                <></>
            )}
        </>
    );
};

export default CategoryProductList;
