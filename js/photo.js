document.addEventListener("DOMContentLoaded", () => {

    const albumInput =
        document.getElementById("albumInput");

    const cameraInput =
        document.getElementById("cameraInput");

    const albumButton =
        document.getElementById("albumButton");

    const cameraButton =
        document.getElementById("cameraButton");

    const preview =
        document.getElementById("photoPreview");

    const status =
        document.getElementById("photoStatus");

    const obsForm =
        document.getElementById("obsForm");

    if (!albumInput || !cameraInput || !preview) {
        return;
    }

    const MAX_PHOTOS = 3;
    const MAX_SIZE = 1600;
    const QUALITY = 0.8;

    let photos = [];
    let processing = false;
    let generation = 0;

    window.ecoPhotos = photos;

    // 開啟手機相簿

    albumButton.addEventListener("click", () => {
        albumInput.click();
    });

    // 開啟手機相機

    cameraButton.addEventListener("click", () => {
        cameraInput.click();
    });

    // 自動壓縮照片

    function compressPhoto(file) {

        return new Promise((resolve, reject) => {

            const reader = new FileReader();

            reader.onload = () => {

                const image = new Image();

                image.onload = () => {

                    try {

                        let width = image.width;
                        let height = image.height;

                        const scale = Math.min(
                            1,
                            MAX_SIZE / Math.max(width, height)
                        );

                        width = Math.max(
                            1, Math.round(width * scale)
                        );

                        height = Math.max(
                            1, Math.round(height * scale)
                        );

                        const canvas =
                            document.createElement("canvas");

                        canvas.width = width;
                        canvas.height = height;

                        const ctx = canvas.getContext("2d");

                        ctx.fillStyle = "#ffffff";
                        ctx.fillRect(0, 0, width, height);

                        ctx.drawImage(
                            image,
                            0,
                            0,
                            width,
                            height
                        );

                        const data = canvas.toDataURL(
                            "image/jpeg",
                            QUALITY
                        );

                        resolve({
                            name: file.name.replace(
                                /\.[^.]+$/, ""
                            ) + ".jpg",
                            type: "image/jpeg",
                            data: data
                        });

                    } catch (error) {
                        reject(error);
                    }
                };

                image.onerror = () => {
                    reject(
                        new Error(
                            "無法讀取此照片，請改用 JPG 或 PNG。"
                        )
                    );
                };

                image.src = reader.result;
            };

            reader.onerror = () => {
                reject(new Error("照片讀取失敗"));
            };

            reader.readAsDataURL(file);
        });
    }

    // 顯示照片預覽

    function renderPhotos() {

        preview.replaceChildren();

        photos.forEach((photo, index) => {

            const item = document.createElement("div");
            item.className = "photo-item";

            const image = document.createElement("img");

            image.src = photo.data;
            image.alt = `生態觀察照片 ${index + 1}`;

            const remove =
                document.createElement("button");

            remove.type = "button";
            remove.className = "photo-remove";
            remove.textContent = "×";

            remove.setAttribute(
                "aria-label",
                `移除第 ${index + 1} 張照片`
            );

            remove.addEventListener("click", () => {
                photos.splice(index, 1);
                renderPhotos();
            });

            item.appendChild(image);
            item.appendChild(remove);

            preview.appendChild(item);
        });

        window.ecoPhotos = photos;

        status.textContent =
            `已選擇 ${photos.length} / ${MAX_PHOTOS} 張照片`;

        if (photos.length === 0) {
            status.textContent = "尚未選擇照片（0 / 3）";
        }
    }

    // 處理選取的照片

    async function handleFiles(event) {

        const files = Array.from(event.target.files);

        if (processing || files.length === 0) {
            event.target.value = "";
            return;
        }

        processing = true;

        const currentGeneration = generation;

        albumButton.disabled = true;
        cameraButton.disabled = true;

        let messages = [];

        try {

            for (const file of files) {

                if (currentGeneration !== generation) {
                    break;
                }

                if (photos.length >= MAX_PHOTOS) {
                    messages.push("最多只能選擇三張照片");
                    break;
                }

                if (!file.type.startsWith("image/")) {
                    messages.push("請選擇圖片格式");
                    continue;
                }

                if (file.size > 20 * 1024 * 1024) {
                    messages.push("單張原始照片不得超過 20MB");
                    continue;
                }

                status.textContent = "正在處理照片...";

                try {

                    const compressed =
                        await compressPhoto(file);

                    if (currentGeneration !== generation) {
                        break;
                    }

                    photos.push(compressed);

                } catch (error) {

                    messages.push(error.message);
                }
            }

        } finally {

            processing = false;

            albumButton.disabled = false;
            cameraButton.disabled = false;

            event.target.value = "";

            renderPhotos();

            if (messages.length) {
                status.textContent +=
                    "｜" + messages.join("；");
            }
        }
    }

    albumInput.addEventListener("change", handleFiles);

    cameraInput.addEventListener("change", handleFiles);

    // 表單重設時清除照片

    obsForm.addEventListener("reset", () => {

        generation++;

        photos.length = 0;

        albumInput.value = "";
        cameraInput.value = "";

        renderPhotos();
    });

    renderPhotos();
});