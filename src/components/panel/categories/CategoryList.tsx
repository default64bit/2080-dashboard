"use client";
import { Category, deleteSingleCategory, reorderCategories } from "@/requests/category.fetch";
import { Reorder } from "framer-motion";
import { PointerEvent, useState } from "react";
import CategoryItem from "./Category";

const CategoryList = ({ list }: { list: Category[] }) => {
    const [categoryList, setList] = useState(list);
    const [readyToReorder, setReadyToReorder] = useState(false);

    const reprioritize = (cList: Category[]) => {
        return cList.map((category, i) => {
            category.priority = i;
            category.subCategories = reprioritize(category.subCategories || []);
            return category;
        });
    };

    const onReorder = (cList: Category[]) => {
        setList(reprioritize(cList));
        setReadyToReorder(true);
    };

    const onPointerUp = async (onPointerUp: PointerEvent) => {
        if (!readyToReorder) return;
        setReadyToReorder(false);
        await reorderCategories(categoryList)
            .then(() => {
                // TODO : make toast to inform user order updated
            })
            .catch((e) => {
                // TODO : make toast to inform user order did not update
            });
    };

    const deleteHandle = async (index: number) => {
        await deleteSingleCategory("client", categoryList[index].id);
        setList(categoryList.filter((val, i) => i !== index));
    };

    return (
        <>
            {list.length > 0 ? (
                <Reorder.Group axis="y" values={categoryList} onReorder={onReorder} onPointerUp={onPointerUp}>
                    {categoryList.map((category, i) => (
                        <CategoryItem category={category} list={categoryList} deleteHandle={() => deleteHandle(i)} key={category.id} />
                    ))}
                </Reorder.Group>
            ) : (
                <></>
            )}
        </>
    );
};

export default CategoryList;
