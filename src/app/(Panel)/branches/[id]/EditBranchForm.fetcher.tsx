import EditBranchForm from "@/components/panel/branches/EditBranchForm";
import { getSingleBranch } from "@/requests/branch.fetch";

const EditBranchFetcher = async ({ branchId }: { branchId: string }) => {
    const allPromises = await Promise.allSettled([getSingleBranch("server", branchId).catch(() => undefined)]);

    const branch = allPromises[0].status == "fulfilled" ? allPromises[0].value : undefined;
    if (!branch) return <></>;

    return (
        <>
            <EditBranchForm branch={branch} />
        </>
    );
};

export default EditBranchFetcher;
