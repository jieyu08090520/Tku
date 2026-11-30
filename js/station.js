
document.addEventListener("DOMContentLoaded", () => {

    const stations = window.ECO_CONFIG.stations;

    const form = document.getElementById("obsForm");

    if (!form) return;

    const select = form.querySelector(
        'select[name="station"]'
    );

    if (!select) return;

    const params = new URLSearchParams(
        window.location.search
    );

    const stationId = params.get("station");

    const selected = stations.find(
        station => station.id === stationId
    );

    select.replaceChildren();

    // 從地圖進入時，只顯示對應觀察站

    const options = selected
        ? [selected]
        : stations;

    options.forEach(station => {

        const option =
            document.createElement("option");

        option.value = station.value;

        option.textContent = selected
            ? station.value
            : `${station.value}｜${station.place}`;

        option.defaultSelected =
            Boolean(selected);

        select.appendChild(option);

    });

    // 一般進入學習任務，保留六個選項

    if (!selected) return;

    select.hidden = true;

    const locked =
        document.createElement("input");

    locked.type = "text";
    locked.readOnly = true;
    locked.value =
        `${selected.value}｜${selected.place}`;

    locked.style.background = "#edf3e8";
    locked.style.fontWeight = "600";

    select.insertAdjacentElement(
        "afterend", locked
    );

    const notice =
        document.createElement("p");

    notice.className = "note";

    notice.textContent =
        "🔒 已依據校園探索地圖鎖定觀察站";

    locked.insertAdjacentElement(
        "afterend", notice
    );

    const title =
        document.querySelector("#observe h2");

    if (title) {

        title.textContent =
            `${selected.icon} ${selected.name}｜${selected.place}`;

        const task =
            document.createElement("article");

        const heading =
            document.createElement("h3");

        heading.textContent = "本站探索任務";

        task.appendChild(heading);

        selected.items.forEach((text, index) => {

            const item =
                document.createElement("p");

            item.textContent =
                `${index + 1}. ${text}`;

            task.appendChild(item);

        });

        const back =
            document.createElement("a");

        back.href = "map.html";

        back.textContent =
            "← 返回校園探索地圖";

        back.className = "btn secondary";

        task.appendChild(back);

        title.insertAdjacentElement(
            "afterend", task
        );

    }

});
