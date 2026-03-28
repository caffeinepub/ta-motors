import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CarListing {
    id: bigint;
    model: string;
    title: string;
    mileage: bigint;
    city: string;
    year: bigint;
    description: string;
    available: boolean;
    imageUrl: string;
    fuelType: string;
    brand: string;
    price: bigint;
    bodyType: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCarListing(listing: CarListing): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteCarListing(id: bigint): Promise<void>;
    filterListingsByBodyType(bodyType: string): Promise<Array<CarListing>>;
    filterListingsByBrand(brand: string): Promise<Array<CarListing>>;
    filterListingsByCity(city: string): Promise<Array<CarListing>>;
    filterListingsByFuelType(fuelType: string): Promise<Array<CarListing>>;
    filterListingsByPriceRange(minPrice: bigint, maxPrice: bigint): Promise<Array<CarListing>>;
    filterListingsByYearRange(minYear: bigint, maxYear: bigint): Promise<Array<CarListing>>;
    getAllAvailableListings(): Promise<Array<CarListing>>;
    getAllBodyTypes(): Promise<Array<string>>;
    getAllBrands(): Promise<Array<string>>;
    getAllCities(): Promise<Array<string>>;
    getAllFuelTypes(): Promise<Array<string>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getListingById(id: bigint): Promise<CarListing | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    toggleAvailability(id: bigint): Promise<void>;
    updateCarListing(id: bigint, listing: CarListing): Promise<void>;
}
