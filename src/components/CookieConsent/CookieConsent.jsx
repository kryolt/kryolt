import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X, ShieldCheck, Settings2 } from "lucide-react";

import "./CookieConsent.css";

const STORAGE_KEY = "kryolt_cookie_consent";

const defaultPreferences = {
    essential: true,
    functional: false,
    analytics: false,
    marketing: false,
};

const PREFERENCE_ITEMS = [
    {
        key: "essential",
        title: "Essential Cookies",
        description: "Necessary for the website to function.",
    },
    {
        key: "functional",
        title: "Functional Cookies",
        description: "Remember settings and improve your experience.",
    },
    {
        key: "analytics",
        title: "Analytics Cookies",
        description: "Help us understand website usage and performance.",
    },
    {
        key: "marketing",
        title: "Marketing Cookies",
        description: "Used to measure and improve advertising campaigns.",
    },
];

export default function CookieConsent() {
    const [visible, setVisible] = useState(false);
    const [customize, setCustomize] = useState(false);
    const [preferences, setPreferences] = useState(defaultPreferences);

    useEffect(() => {
        let savedConsent = null;

        try {
            savedConsent = localStorage.getItem(STORAGE_KEY);
            if (savedConsent) {
                const parsed = JSON.parse(savedConsent);
                if (parsed?.preferences) {
                    setPreferences({
                        ...defaultPreferences,
                        ...parsed.preferences,
                        essential: true,
                    });
                }
            } else {
                setVisible(true);
            }
        } catch {
            setVisible(true);
        }

        const openSettings = () => {
            try {
                const saved = localStorage.getItem(STORAGE_KEY);
                if (saved) {
                    const parsed = JSON.parse(saved);
                    setPreferences({
                        ...defaultPreferences,
                        ...(parsed?.preferences || {}),
                        essential: true,
                    });
                }
            } catch {
                setPreferences(defaultPreferences);
            }

            setCustomize(true);
            setVisible(true);
        };

        window.addEventListener("kryolt:open-cookie-settings", openSettings);

        return () => {
            window.removeEventListener("kryolt:open-cookie-settings", openSettings);
        };
    }, []);

    const saveConsent = (selectedPreferences, choice) => {
        const normalizedPreferences = {
            ...defaultPreferences,
            ...selectedPreferences,
            essential: true,
        };

        const consent = {
            preferences: normalizedPreferences,
            choice,
            timestamp: new Date().toISOString(),
            policyVersion: "1.0",
        };

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
        } catch {
            // Ignore storage errors in restricted contexts
        }

        setPreferences(normalizedPreferences);
        setVisible(false);
        setCustomize(false);

        window.dispatchEvent(
            new CustomEvent("kryolt:consent-updated", {
                detail: consent,
            })
        );
    };

    const acceptAll = () => {
        saveConsent(
            {
                essential: true,
                functional: true,
                analytics: true,
                marketing: true,
            },
            "accepted_all"
        );
    };

    const rejectOptional = () => {
        saveConsent(defaultPreferences, "rejected_optional");
    };

    const togglePreference = (key) => {
        if (key === "essential") return;

        setPreferences((previous) => ({
            ...previous,
            [key]: !previous[key],
        }));
    };

    useEffect(() => {
        if (!visible) return;

        const onKeyDown = (event) => {
            if (event.key === "Escape") {
                rejectOptional();
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    });

    if (!visible) return null;

    return (
        <div className="kr-cookie-overlay">
            <div
                className="kr-cookie-card"
                role="dialog"
                aria-modal="true"
                aria-labelledby="kr-cookie-title"
            >
                <div className="kr-cookie-top">
                    <div className="kr-cookie-brand">
                        <div className="kr-cookie-icon" aria-hidden="true">
                            <ShieldCheck size={22} />
                        </div>
                        <span>
                            KRYOLT <small>PRIVACY CENTER</small>
                        </span>
                    </div>

                    <button
                        type="button"
                        className="kr-cookie-close"
                        onClick={rejectOptional}
                        aria-label="Reject optional cookies and close"
                    >
                        <X size={19} aria-hidden="true" />
                    </button>
                </div>

                {!customize ? (
                    <>
                        <span className="kr-cookie-label">
                            YOUR PRIVACY MATTERS
                        </span>

                        <h2 id="kr-cookie-title">
                            Your privacy, <span>your choice.</span>
                        </h2>

                        <p className="kr-cookie-description">
                            We use cookies to keep our website working properly,
                            understand how visitors use KRYOLT and improve your
                            browsing experience. You can choose which optional
                            cookies you allow.
                        </p>

                        <div className="kr-cookie-info">
                            <div>
                                <strong>Essential Cookies</strong>
                                <span>
                                    Required for basic website functionality.
                                </span>
                            </div>
                            <span className="kr-cookie-always">ALWAYS ON</span>
                        </div>

                        <div className="kr-cookie-actions">
                            <button
                                type="button"
                                onClick={acceptAll}
                                className="kr-cookie-accept"
                            >
                                Accept All
                            </button>

                            <button
                                type="button"
                                onClick={rejectOptional}
                                className="kr-cookie-reject"
                            >
                                Reject Optional
                            </button>

                            <button
                                type="button"
                                onClick={() => setCustomize(true)}
                                className="kr-cookie-customize"
                            >
                                <Settings2 size={16} aria-hidden="true" />
                                <span>Customize</span>
                            </button>
                        </div>

                        <div className="kr-cookie-footer">
                            <span>Manage your privacy preferences anytime.</span>
                            <Link
                                to="/cookie-policy"
                                onClick={() => setVisible(false)}
                            >
                                Cookie Policy
                            </Link>
                        </div>
                    </>
                ) : (
                    <>
                        <span className="kr-cookie-label">
                            PRIVACY SETTINGS
                        </span>

                        <h2 id="kr-cookie-title">
                            Customize your <span>preferences.</span>
                        </h2>

                        <p className="kr-cookie-description">
                            Choose which categories of cookies you want to
                            allow. Essential cookies cannot be disabled.
                        </p>

                        <div className="kr-cookie-preferences">
                            {PREFERENCE_ITEMS.map((item) => (
                                <div
                                    className="kr-cookie-preference"
                                    key={item.key}
                                >
                                    <div>
                                        <strong>{item.title}</strong>
                                        <span>{item.description}</span>
                                    </div>

                                    {item.key === "essential" ? (
                                        <span className="kr-cookie-always">
                                            ALWAYS ON
                                        </span>
                                    ) : (
                                        <button
                                            type="button"
                                            role="switch"
                                            aria-checked={Boolean(
                                                preferences[item.key]
                                            )}
                                            aria-label={`Toggle ${item.title}`}
                                            className={`kr-cookie-switch ${preferences[item.key]
                                                    ? "active"
                                                    : ""
                                                }`}
                                            onClick={() =>
                                                togglePreference(item.key)
                                            }
                                        >
                                            <span />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="kr-cookie-actions">
                            <button
                                type="button"
                                onClick={() =>
                                    saveConsent(preferences, "custom")
                                }
                                className="kr-cookie-accept"
                            >
                                Save Preferences
                            </button>

                            <button
                                type="button"
                                onClick={rejectOptional}
                                className="kr-cookie-reject"
                            >
                                Reject Optional
                            </button>
                        </div>

                        <button
                            type="button"
                            className="kr-cookie-back"
                            onClick={() => setCustomize(false)}
                        >
                            Back to cookie options
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}