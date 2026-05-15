import { useState } from "react";
import "./App.css";
import { MESSAGE_TYPES } from "./constants/messages";

function App() {
    const [copied, setCopied] = useState(false);
    const [pasted, setPasted] = useState(false);

    const sendMessage = async (
        type: (typeof MESSAGE_TYPES)[keyof typeof MESSAGE_TYPES]
    ) => {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true,
        });

        if (!tab.id) return;

        await chrome.tabs.sendMessage(tab.id, { type });
    };

    const copyCookies = async () => {
        await sendMessage(MESSAGE_TYPES.COPY_COOKIES);

        setCopied(true);
        setTimeout(() => {
            setCopied(false);
        }, 1000);
    };

    const pasteCookies = async () => {
        await sendMessage(MESSAGE_TYPES.PASTE_COOKIES);

        setPasted(true);
        setTimeout(() => {
            setPasted(false);
        }, 1000);
    };

    return (
        <>
            <section id="center">
                <button type="button" className="counter" onClick={copyCookies}>
                    {copied ? "✓ Copied" : "Copy Cookies"}
                </button>
                <button
                    type="button"
                    className="counter"
                    onClick={pasteCookies}
                >
                    {pasted ? "✓ Pasted" : "Paste Cookies"}
                </button>
            </section>
        </>
    );
}

export default App;
