import { getLoggedAdminInfo } from "@/requests/admin.fetch";
import ProvidersFiller from "./ProviderFiller";

const ProvidersFetcher = async () => {
    const loggedAdminInfo = await getLoggedAdminInfo("server")
        .then((admin) => admin)
        .catch(() => undefined);

    return (
        <>
            <ProvidersFiller data={{ loggedAdminInfo }} />
        </>
    );
};

export default ProvidersFetcher;
