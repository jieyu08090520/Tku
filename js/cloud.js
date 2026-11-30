
document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    const form = $("obsForm");

    if (!form) return;

    const originalButton = $("formalObs");

    if (!originalButton) return;

    const status = $("formalStatus");

    let uploading = false;

    let lastData = "";

    let lastId = "";

    // ==============================
    // 新增植物名稱欄位
    // ==============================

    const nameLabel =
        document.createElement("label");

    nameLabel.textContent =
        "植物／生物名稱（選填）";

    const nameInput =
        document.createElement("input");

    nameInput.type = "text";

    nameInput.name = "speciesName";

    nameInput.maxLength = 80;

    nameInput.placeholder =
        "例如：榕樹、酢漿草，不知道可留空";

    nameLabel.append(nameInput);

    const typeSelect = form.querySelector(

        'select[name="type"]'

    );

    if (typeSelect) {

        const typeLabel =
            typeSelect.closest("label");

        (typeLabel || typeSelect)

            .insertAdjacentElement(

                "afterend",

                nameLabel

            );

        if (

            !Array.from(typeSelect.options)

                .some(option =>
                    option.value === "花卉"
                )

        ) {

            typeSelect.add(

                new Option("花卉", "花卉")

            );

        }

    }

    // ==============================
    // 隱藏舊版照片網址欄位
    // ==============================

    const oldPhoto = form.querySelector(

        'input[name="photo"]'

    );

    if (oldPhoto) {

        const label =
            oldPhoto.closest("label");

        if (label) {

            label.style.display = "none";

        } else {

            oldPhoto.hidden = true;

        }

        oldPhoto.disabled = true;

    }

    // ==============================
    // 照片上傳說明
    // ==============================

    const photoNotice =
        document.querySelector(".photo-box .note");

    if (photoNotice) {

        photoNotice.textContent =

            "每筆紀錄最多三張照片，" +

            "每組匿名參與代碼累計最多20張。" +

            "照片會自動壓縮並上傳雲端。" +

            "請勿拍攝人臉、學生證或個人資料。";

    }

    // ==============================
    // 雲端圖鑑儲存設定
    // ==============================

    const uploadBox =
        document.createElement("div");

    uploadBox.style.cssText = `

        background:#edf3e8;

        border:1px solid #cadbc8;

        border-radius:12px;

        padding:16px;

        margin:16px 0;

        width:100%;

        box-sizing:border-box;

    `;

    uploadBox.innerHTML = `

        <h3>雲端圖鑑儲存設定</h3>

        <div style="
            background:#ffffff;
            border:1px solid #cadbc8;
            border-radius:12px;
            padding:18px;
            margin-bottom:16px;
        ">

            <h3 style="
                color:#245b40;
                margin-top:0;
            ">

                📷 個人照片上傳額度

            </h3>

            <div style="
                color:#245b40;
                font-size:30px;
                font-weight:bold;
                margin:12px 0;
            ">

                20 張

            </div>

            <p style="font-size:14px;">

                每組匿名參與代碼累計最多20張，
                每筆觀察紀錄最多3張照片。

            </p>

            <div id="photoQuotaStatus"
                 role="status"
                 style="
                     background:#edf3e8;
                     padding:12px;
                     border-radius:8px;
                     font-size:14px;
                     margin:12px 0;
                 ">

                請輸入匿名參與代碼及驗證碼，
                即可查詢已使用的照片額度。

            </div>

            <button type="button"
                    id="checkPhotoQuota"
                    class="secondary"
                    style="width:100%;">

                📊 查詢我的照片額度

            </button>

        </div>

        <div style="
            background:#e1ebdc;
            border:1px solid #c5d7c1;
            border-radius:10px;
            padding:16px;
            margin-bottom:18px;
            line-height:1.8;
        ">

            <strong style="color:#245b40;">

                🔒 雲端儲存空間保護機制

            </strong>

            <p style="
                font-size:14px;
                color:#42634b;
                margin:8px 0;
            ">

                為避免大量或非課程用途的照片上傳，
                造成 Google Drive 雲端硬碟
                儲存空間不足，

                本平台設有課程上傳驗證碼
                及個人照片數量限制。

                每組匿名參與代碼累計最多20張照片，
                請珍惜雲端儲存資源，
                勿重複上傳或濫用紀錄功能。

            </p>

            <p style="
                color:#245b40;
                font-weight:bold;
                margin:8px 0;
            ">

                達到照片上傳上限後，
                仍可提交純文字觀察紀錄。

            </p>

            <p style="font-size:14px;">

                請向課程管理者取得上傳驗證碼。

            </p>

        </div>

        <label>

            課程上傳驗證碼

            <input
                type="password"
                id="cloudUploadCode"
                autocomplete="off"
                placeholder="請輸入課程提供的驗證碼">

        </label>

        <label style="
            display:flex;
            align-items:flex-start;
            gap:10px;
            margin-top:16px;
            line-height:1.8;
        ">

            <input
                type="checkbox"
                id="galleryConsent"
                style="
                    width:auto;
                    flex-shrink:0;
                    margin-top:6px;
                ">

            <span>

                我同意將本次生態照片、觀察內容、
                GPS位置、觀察站及溫度展示於公開圖鑑。
                匿名參與代碼不會公開。

            </span>

        </label>

    `;

    originalButton.insertAdjacentElement(

        "beforebegin",

        uploadBox

    );

    // ==============================
    // 替換正式提交按鈕
    // ==============================

    const button =
        originalButton.cloneNode(true);

    button.type = "button";

    button.textContent =
        "☁️ 送出紀錄並新增至圖鑑";

    originalButton.replaceWith(button);

    // ==============================
    // 檢查 Apps Script 雲端網址
    // ==============================

    function getEndpoint() {

        const endpoint =
            new URL(window.ECO_CLOUD_URL);

        if (

            endpoint.protocol !== "https:" ||

            endpoint.hostname !==
                "script.google.com" ||

            !endpoint.pathname.endsWith("/exec")

        ) {

            throw new Error(

                "尚未設定正確的Google Apps Script網址。"

            );

        }

        return endpoint.href;

    }

    // ==============================
    // 傳送資料至 Apps Script
    // ==============================

    function submitCloud(
        payload,
        target = "_self"
    ) {

        const cloudForm =
            document.createElement("form");

        cloudForm.method = "POST";

        cloudForm.action = getEndpoint();

        cloudForm.target = target;

        cloudForm.hidden = true;

        const input =
            document.createElement("input");

        input.type = "hidden";

        input.name = "payload";

        input.value =
            JSON.stringify(payload);

        cloudForm.append(input);

        document.body.append(cloudForm);

        cloudForm.submit();

        setTimeout(() => {

            cloudForm.remove();

        }, 1000);

    }

    // ==============================
    // 取得匿名參與代碼
    // ==============================

    function getCode() {

        const input =
            form.querySelector('[name="code"]');

        return String(

            input?.value || ""

        ).trim().toUpperCase();

    }

    function validCode(code) {

        return /^[A-Z0-9][A-Z0-9_-]{0,39}$/

            .test(code);

    }

    // ==============================
    // 查詢個人照片額度
    // ==============================

    $("checkPhotoQuota")

        .addEventListener("click", () => {

            const quotaStatus =
                $("photoQuotaStatus");

            const code = getCode();

            const uploadCode =
                $("cloudUploadCode").value.trim();

            if (!validCode(code)) {

                quotaStatus.textContent =

                    "請先輸入有效的匿名參與代碼，" +
                    "例如 A001。";

                return;

            }

            if (!uploadCode) {

                quotaStatus.textContent =
                    "請先輸入課程上傳驗證碼。";

                $("cloudUploadCode").focus();

                return;

            }

            try {

                // 使用新分頁查詢，
                // 不會清除原本已填寫的觀察紀錄

                submitCloud({

                    action: "quota",

                    code: code,

                    uploadCode: uploadCode

                }, "_blank");

                quotaStatus.textContent =

                    "請在新分頁查看目前照片額度。" +

                    "若沒有開啟新分頁，" +

                    "請確認瀏覽器允許開啟新視窗。";

            } catch (error) {

                quotaStatus.textContent =

                    "額度查詢失敗：" +

                    error.message;

            }

        });

    // ==============================
    // 照片壓縮處理
    // ==============================

    function compress(dataUrl) {

        return new Promise((resolve, reject) => {

            const image = new Image();

            image.onload = () => {

                try {

                    const scale = Math.min(

                        1,

                        1000 / Math.max(

                            image.width,

                            image.height

                        )

                    );

                    const canvas =
                        document.createElement("canvas");

                    canvas.width = Math.max(

                        1,

                        Math.round(
                            image.width * scale
                        )

                    );

                    canvas.height = Math.max(

                        1,

                        Math.round(
                            image.height * scale
                        )

                    );

                    const ctx =
                        canvas.getContext("2d");

                    ctx.fillStyle = "#ffffff";

                    ctx.fillRect(

                        0,
                        0,
                        canvas.width,
                        canvas.height

                    );

                    ctx.drawImage(

                        image,
                        0,
                        0,
                        canvas.width,
                        canvas.height

                    );

                    let quality = 0.75;

                    let result = canvas.toDataURL(

                        "image/jpeg",

                        quality

                    );

                    while (

                        result.length > 450000 &&

                        quality > 0.25

                    ) {

                        quality -= 0.1;

                        result = canvas.toDataURL(

                            "image/jpeg",

                            quality

                        );

                    }

                    if (result.length > 450000) {

                        reject(

                            new Error(

                                "照片過大，請重新選取。"

                            )

                        );

                        return;

                    }

                    resolve(result);

                } catch (error) {

                    reject(error);

                }

            };

            image.onerror = () => {

                reject(

                    new Error("無法處理照片。")

                );

            };

            image.src = dataUrl;

        });

    }

    // ==============================
    // 產生紀錄編號
    // ==============================

    function generateId() {

        if (crypto.randomUUID) {

            return crypto.randomUUID();

        }

        return Array.from(

            crypto.getRandomValues(

                new Uint8Array(16)

            )

        ).map(

            n => n.toString(16).padStart(2, "0")

        ).join("");

    }

    // ==============================
    // 正式送出觀察紀錄
    // ==============================

    button.addEventListener("click", async () => {

        if (uploading) return;

        if (!form.reportValidity()) return;

        const data = new FormData(form);

        const code = getCode();

        const note = String(

            data.get("note") || ""

        ).trim();

        const gps = window.ecoGps;

        const uploadCode =
            $("cloudUploadCode").value.trim();

        // 驗證匿名代碼

        if (!validCode(code)) {

            status.textContent =

                "請輸入有效的匿名參與代碼，" +
                "例如 A001。";

            return;

        }

        // 驗證 GPS

        if (

            !gps ||

            !Number.isFinite(gps.lat) ||

            !Number.isFinite(gps.lng) ||

            !Number.isFinite(gps.accuracy)

        ) {

            status.textContent =
                "請先取得GPS定位。";

            return;

        }

        if (

            gps.accuracy < 0 ||

            gps.accuracy > 500 ||

            !Number.isFinite(
                Date.parse(gps.time)
            ) ||

            Math.abs(

                Date.now() -
                Date.parse(gps.time)

            ) > 30 * 60 * 1000

        ) {

            status.textContent =

                "定位誤差過大或定位已逾時，" +

                "請重新取得GPS。";

            return;

        }

        if (

            gps.lat < 25.170 ||

            gps.lat > 25.181 ||

            gps.lng < 121.444 ||

            gps.lng > 121.457

        ) {

            status.textContent =

                "目前位置不在預設校園周邊範圍，" +

                "請到校園內再提交。";

            return;

        }

        // 驗證觀察內容

        if (!note) {

            status.textContent =
                "請輸入觀察內容。";

            return;

        }

        // 驗證課程密碼

        if (!uploadCode) {

            status.textContent =
                "請輸入課程上傳驗證碼。";

            $("cloudUploadCode").focus();

            return;

        }

        // 確認公開同意

        if (!$("galleryConsent").checked) {

            status.textContent =
                "請確認公開展示同意。";

            return;

        }

        // 檢查照片處理狀態

        if (

            $("albumButton")?.disabled ||

            $("cameraButton")?.disabled

        ) {

            status.textContent =

                "照片仍在處理中，" +

                "請稍後再送出。";

            return;

        }

        try {

            getEndpoint();

        } catch (error) {

            status.textContent = error.message;

            return;

        }

        uploading = true;

        button.disabled = true;

        button.textContent =
            "正在處理紀錄...";

        try {

            const selectedPhotos = [

                ...(window.ecoPhotos || [])

            ];

            if (selectedPhotos.length > 3) {

                throw new Error(

                    "每筆紀錄最多三張照片。"

                );

            }

            const photos = [];

            // 逐張壓縮照片

            for (

                let i = 0;

                i < selectedPhotos.length;

                i++

            ) {

                status.textContent =

                    "正在壓縮第 " +

                    (i + 1) +

                    " 張照片...";

                photos.push(

                    await compress(

                        selectedPhotos[i].data

                    )

                );

            }

            // 整合觀察資料

            const payload = {

                action: "submit",

                code: code,

                station: String(

                    data.get("station") || ""

                ),

                type: String(

                    data.get("type") || ""

                ),

                name: String(

                    data.get("speciesName") || ""

                ).trim() || "尚未辨識",

                temp: String(

                    data.get("temp") || ""

                ),

                note: note,

                gps: {

                    lat: gps.lat,

                    lng: gps.lng,

                    accuracy: gps.accuracy,

                    time: gps.time

                },

                photos: photos,

                uploadCode: uploadCode,

                consent: true

            };

            // 避免重複提交

            const serialized =
                JSON.stringify(payload);

            if (serialized !== lastData) {

                lastData = serialized;

                lastId = generateId();

            }

            payload.id = lastId;

            status.textContent =

                "正在驗證照片額度並提交雲端資料，" +

                "請以伺服器回傳結果為準。";

            button.textContent =
                "☁️ 正在上傳雲端...";

            // 後端會再次驗證20張限制

            submitCloud(payload);

        } catch (error) {

            status.textContent =

                "提交失敗：" +

                error.message;

            uploading = false;

            button.disabled = false;

            button.textContent =

                "☁️ 送出紀錄並新增至圖鑑";

        }

    });

    // ==============================
    // 返回網頁時恢復按鈕
    // ==============================

    window.addEventListener("pageshow", () => {

        uploading = false;

        button.disabled = false;

        button.textContent =

            "☁️ 送出紀錄並新增至圖鑑";

    });

});
