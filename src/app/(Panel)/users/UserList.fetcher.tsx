import { columns } from "@/components/panel/users/UserColumns";
import { DataTable } from "@/components/shadcn/DataTable";
import { PaginatedResponse, QueryParam } from "@/interfaces/request.interface";
import { User, getUsersList } from "@/requests/user.fetch";

const UserListFetcher = async () => {
    let { records, total, page, pageTotal } = await getUsersList("server");

    const reFetchUsers = async (queryParam: QueryParam): Promise<PaginatedResponse<User>> => {
        "use server";
        return await getUsersList("server", queryParam);
    };

    return (
        <>
            <DataTable columns={columns} data={records} paginationMetadata={{ total, page, pageTotal }} fetcher={reFetchUsers} />
        </>
    );
};

export default UserListFetcher;
