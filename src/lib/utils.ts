import { Admin } from "@/requests/admin.fetch";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function sleep(miliseconds: number): Promise<void> {
    return new Promise((resolve, reject) => {
        setTimeout(() => resolve(), miliseconds);
    });
}

export const checkPermissions = (PermissionsToCheck: string[] = [], admin: Admin, style = "OR") => {
    if (admin.role.name == "SuperAdmin") return true;

    const Permissions = admin.role.permissions || [];
    if (style == "AND") {
        for (let i = 0; i < PermissionsToCheck.length; i++) {
            if (Permissions.indexOf(PermissionsToCheck[i]) == -1) return false;
        }
        return true;
    } else {
        for (let i = 0; i < PermissionsToCheck.length; i++) {
            if (Permissions.indexOf(PermissionsToCheck[i]) != -1) return true;
        }
        return false;
    }
};

export const deg2rad = (deg: number) => {
    return deg * (Math.PI / 180);
};

export const getDistanceFromLatLonInKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1); // deg2rad below
    const dLon = deg2rad(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km;
};
