"use client";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/shadcn/UseToast";
import { Combo, reorderCombos } from "@/requests/combo.fetch";
import { PointerEvent, useState } from "react";
import { Reorder } from "framer-motion";
import ComboSortItem from "./CategoryProductItem";

const SortComboList = ({ combos }: { combos: Combo[] }) => {
    const { toast } = useToast();
    const router = useRouter();

    const [comboList, setList] = useState(combos);
    const [readyToReorder, setReadyToReorder] = useState(false);

    const reprioritize = (cList: Combo[]) => {
        return cList.map((combo, i) => {
            combo.priority = i;
            return combo;
        });
    };

    const onReorder = (cList: Combo[]) => {
        setList(reprioritize(cList));
        setReadyToReorder(true);
    };

    const onPointerUp = async (onPointerUp: PointerEvent) => {
        if (!readyToReorder) return;
        setReadyToReorder(false);
        await reorderCombos(comboList)
            .then(() => {
                // TODO : make toast to inform user order updated
            })
            .catch((e) => {
                // TODO : make toast to inform user order did not update
            });
    };

    return (
        <>
            {comboList.length > 0 ? (
                <Reorder.Group className="flex flex-col gap-2 w-full" axis="y" values={comboList} onReorder={onReorder} onPointerUp={onPointerUp}>
                    {comboList.map((combo, i) => (
                        <ComboSortItem combo={combo} key={combo.id} />
                    ))}
                </Reorder.Group>
            ) : (
                <></>
            )}
        </>
    );
};

export default SortComboList;
