import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type Time = bigint;
export interface MediaItem {
    media?: ExternalBlob;
    title: string;
    description: string;
    mediaType: MediaType;
    category: string;
    artist: Principal;
    externalUrl?: string;
    uploadTime: Time;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface UserProfile {
    bio: string;
    displayName: string;
    stripeAccountId?: string;
    genres: Array<string>;
    location?: string;
    avatar?: ExternalBlob;
}
export enum MediaType {
    audio = "audio",
    video = "video",
    liveSession = "liveSession"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createGuestCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createMediaItem(mediaId: string, item: MediaItem): Promise<void>;
    deleteMediaItem(mediaId: string): Promise<void>;
    getAllMediaItems(): Promise<Array<MediaItem>>;
    getAllMediaItemsNewestFirst(): Promise<Array<MediaItem>>;
    getAllUserProfiles(): Promise<Array<UserProfile>>;
    getAudioMediaItems(): Promise<Array<MediaItem>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getLiveSessionMediaItems(): Promise<Array<MediaItem>>;
    getMediaByArtist(artist: Principal): Promise<Array<MediaItem>>;
    getMediaByTextArtist(principalText: string): Promise<Array<MediaItem>>;
    getMediaItemsPaginated(page: bigint, pageSize: bigint): Promise<Array<MediaItem>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getUserProfileByTextPrincipal(principalText: string): Promise<UserProfile | null>;
    getVideoMediaItems(): Promise<Array<MediaItem>>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateMediaItem(mediaId: string, item: MediaItem): Promise<void>;
}
