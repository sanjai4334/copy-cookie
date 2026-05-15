import { MESSAGE_TYPES, type ExtensionMessage } from "./constants/messages";
console.log("CONTENT SCRIPT LOADED");
chrome.runtime.onMessage.addListener(async (message: ExtensionMessage) => {
    if (message.type === MESSAGE_TYPES.COPY_COOKIES) {
        await chrome.storage.local.set({ cookies: document.cookie });
    } else if (message.type === MESSAGE_TYPES.PASTE_COOKIES) {
        const result: Record<string, string> = await chrome.storage.local.get(
            "cookies"
        );

        const cookies = result.cookies.split("; ");

        cookies.forEach((cookie: string) => {
            document.cookie = `${cookie}; path=/;`;
        });
    }

    return true;
});
