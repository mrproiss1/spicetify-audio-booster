// NAME: Spotify Audio Booster
// AUTHOR: mrproiss1
// DESCRIPTION: Boost Spotify desktop audio from 0% to 1000% via the ProcessAudioBooster Windows companion app.

(async function spotifyAudioBooster() {
    while (!window.Spicetify || !Spicetify.Playbar || !Spicetify.Playbar.Button) {
        await new Promise((resolve) => setTimeout(resolve, 250));
    }

    const API_BASE = "http://127.0.0.1:47891";
    const RELEASE_URL = "https://github.com/mrproiss1/ProcessAudioBooster/releases/latest";

    const SPEAKER_ICON = `<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.642 3.642 0 0 1-1.33-4.967 3.639 3.639 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0zm-6.924 5.3a2.139 2.139 0 0 0 0 3.7l5.8 3.35V2.8l-5.8 3.35zm8.683 4.29V5.56a2.75 2.75 0 0 1 0 4.88z"/>
        <path d="M11.5 13.614a5.752 5.752 0 0 0 0-11.228v1.55a4.252 4.252 0 0 1 0 8.127v1.55z"/>
    </svg>`;

    const STYLE_ID = "pab-spicetify-styles";
    if (!document.getElementById(STYLE_ID)) {
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = `
            #pab-popover {
                position: fixed;
                right: 24px;
                bottom: 92px;
                width: 280px;
                background: var(--spice-card, #181818);
                color: var(--spice-text, #ffffff);
                border: 1px solid rgba(255, 255, 255, 0.12);
                border-radius: 10px;
                padding: 14px 16px;
                box-shadow: 0 14px 36px rgba(0, 0, 0, 0.65);
                z-index: 99999;
                font-family: var(--font-family, CircularSp, sans-serif);
                font-size: 13px;
                display: none;
            }
            #pab-popover.pab-open { display: block; }
            .pab-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 10px;
            }
            .pab-title {
                font-weight: 700;
                font-size: 14px;
            }
            .pab-badge {
                font-size: 11px;
                padding: 2px 7px;
                border-radius: 999px;
                background: rgba(255, 255, 255, 0.1);
                color: var(--spice-subtext, #b3b3b3);
            }
            .pab-badge.pab-ok {
                background: rgba(29, 185, 84, 0.2);
                color: #1db954;
            }
            .pab-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                margin-bottom: 8px;
            }
            .pab-input-wrap {
                display: flex;
                align-items: center;
                gap: 4px;
            }
            #pab-gain-input {
                width: 60px;
                background: rgba(255, 255, 255, 0.08);
                border: 1px solid rgba(255, 255, 255, 0.16);
                border-radius: 5px;
                color: inherit;
                text-align: right;
                padding: 3px 6px;
                font-size: 13px;
                font-weight: 600;
            }
            #pab-gain-slider {
                width: 100%;
                accent-color: #1db954;
                cursor: pointer;
                margin: 4px 0 12px 0;
            }
            .pab-toggle {
                display: flex;
                align-items: center;
                gap: 8px;
                cursor: pointer;
                user-select: none;
            }
            .pab-offline {
                color: var(--spice-subtext, #b3b3b3);
                line-height: 1.45;
                font-size: 12px;
            }
            .pab-actions {
                display: flex;
                gap: 8px;
                margin-top: 10px;
            }
            .pab-btn {
                flex: 1;
                padding: 7px 10px;
                border-radius: 999px;
                border: none;
                cursor: pointer;
                font-size: 12px;
                font-weight: 700;
                text-align: center;
                text-decoration: none;
            }
            .pab-btn-primary {
                background: #1db954;
                color: #000000;
            }
            .pab-btn-secondary {
                background: rgba(255, 255, 255, 0.12);
                color: #ffffff;
            }
        `;
        document.head.appendChild(style);
    }

    const popover = document.createElement("div");
    popover.id = "pab-popover";
    popover.innerHTML = `
        <div class="pab-header">
            <span class="pab-title">Audio Booster</span>
            <span class="pab-badge" id="pab-status-badge">Connecting...</span>
        </div>
        <div id="pab-controls" style="display:none;">
            <div class="pab-row">
                <span>Boost Gain (0-1000)</span>
                <div class="pab-input-wrap">
                    <input id="pab-gain-input" type="number" min="0" max="1000" value="150" />
                    <span>%</span>
                </div>
            </div>
            <input id="pab-gain-slider" type="range" min="0" max="1000" step="1" value="150" />
            <label class="pab-toggle">
                <input id="pab-enable-toggle" type="checkbox" checked />
                <span>Enable Spotify Boost</span>
            </label>
        </div>
        <div id="pab-offline" class="pab-offline" style="display:none;">
            <div><strong>ProcessAudioBooster</strong> (Windows companion app v1.1.0+) is not running.</div>
            <div style="margin-top:6px;">Install and run the free open-source companion app to boost Spotify past 100% with no virtual cables.</div>
            <div class="pab-actions">
                <a class="pab-btn pab-btn-primary" href="${RELEASE_URL}" target="_blank" rel="noopener noreferrer">Download App</a>
                <button class="pab-btn pab-btn-secondary" id="pab-retry-btn" type="button">Retry</button>
            </div>
        </div>
    `;
    document.body.appendChild(popover);

    const badge = popover.querySelector("#pab-status-badge");
    const controlsEl = popover.querySelector("#pab-controls");
    const offlineEl = popover.querySelector("#pab-offline");
    const slider = popover.querySelector("#pab-gain-slider");
    const input = popover.querySelector("#pab-gain-input");
    const enableToggle = popover.querySelector("#pab-enable-toggle");
    const retryBtn = popover.querySelector("#pab-retry-btn");

    let isOpen = false;
    let sendTimer = null;
    let pendingGain = null;

    function applyStatus(data) {
        controlsEl.style.display = "block";
        offlineEl.style.display = "none";
        slider.value = String(data.gain);
        if (document.activeElement !== input) {
            input.value = String(data.gain);
        }
        enableToggle.checked = Boolean(data.enabled);

        badge.classList.toggle("pab-ok", Boolean(data.enabled));
        if (!data.enabled) {
            badge.textContent = "Bypassed";
        } else if (data.attached) {
            badge.textContent = `${data.gain}% Active`;
        } else {
            badge.textContent = `${data.gain}% Ready`;
        }
        playbarBtn.label = data.enabled ? `Audio Booster (${data.gain}%)` : "Audio Booster (Bypassed)";
    }

    function showOffline() {
        controlsEl.style.display = "none";
        offlineEl.style.display = "block";
        badge.classList.remove("pab-ok");
        badge.textContent = "Offline";
        playbarBtn.label = "Audio Booster (Companion App Offline)";
    }

    async function fetchStatus() {
        try {
            const res = await fetch(`${API_BASE}/status`, { cache: "no-store" });
            if (!res.ok) throw new Error("HTTP " + res.status);
            const data = await res.json();
            applyStatus(data);
        } catch (_) {
            showOffline();
        }
    }

    async function postGain(val) {
        const clamped = Math.max(0, Math.min(1000, Math.round(Number(val) || 0)));
        try {
            const res = await fetch(`${API_BASE}/gain?value=${clamped}`, { method: "POST" });
            if (res.ok) {
                const data = await res.json();
                applyStatus(data);
            }
        } catch (_) {
            showOffline();
        }
    }

    function scheduleGain(val) {
        pendingGain = val;
        if (sendTimer) return;
        sendTimer = setTimeout(() => {
            sendTimer = null;
            if (pendingGain !== null) {
                const toSend = pendingGain;
                pendingGain = null;
                postGain(toSend);
            }
        }, 40);
    }

    slider.addEventListener("input", () => {
        input.value = slider.value;
        scheduleGain(slider.value);
    });

    input.addEventListener("input", () => {
        if (input.value === "") return;
        const clamped = Math.max(0, Math.min(1000, parseInt(input.value, 10) || 0));
        slider.value = String(clamped);
        scheduleGain(clamped);
    });

    input.addEventListener("blur", () => {
        const clamped = Math.max(0, Math.min(1000, parseInt(input.value, 10) || 0));
        input.value = String(clamped);
        slider.value = String(clamped);
        postGain(clamped);
    });

    enableToggle.addEventListener("change", async () => {
        try {
            const res = await fetch(`${API_BASE}/enabled?value=${enableToggle.checked ? 1 : 0}`, { method: "POST" });
            if (res.ok) {
                const data = await res.json();
                applyStatus(data);
            }
        } catch (_) {
            showOffline();
        }
    });

    retryBtn.addEventListener("click", fetchStatus);

    function togglePopover() {
        isOpen = !isOpen;
        popover.classList.toggle("pab-open", isOpen);
        if (isOpen) {
            fetchStatus();
        }
    }

    const playbarBtn = new Spicetify.Playbar.Button(
        "Audio Booster",
        SPEAKER_ICON,
        togglePopover,
        false,
        false
    );

    document.addEventListener("click", (e) => {
        if (!isOpen) return;
        if (popover.contains(e.target)) return;
        if (playbarBtn.element && playbarBtn.element.contains(e.target)) return;
        isOpen = false;
        popover.classList.remove("pab-open");
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && isOpen) {
            isOpen = false;
            popover.classList.remove("pab-open");
        }
    });

    fetchStatus();
})();
