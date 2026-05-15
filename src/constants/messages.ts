export const MESSAGE_TYPES = {
    COPY_COOKIES: "COPY_COOKIES",
    PASTE_COOKIES: "PASTE_COOKIES",
} as const;

export type ExtensionMessage = {
    type: (typeof MESSAGE_TYPES)[keyof typeof MESSAGE_TYPES];
};
