import EditUserForm from "@/components/panel/users/EditUserForm";
import { getSingleUser } from "@/requests/user.fetch";

const EditUserFetcher = async ({ userId }: { userId: string }) => {
    const allPromises = await Promise.allSettled([getSingleUser("server", userId).catch(() => undefined)]);

    const user = allPromises[0].status == "fulfilled" ? allPromises[0].value : undefined;

    if (!user) return <></>;

    return (
        <>
            <EditUserForm user={user} />
        </>
    );
};

export default EditUserFetcher;
