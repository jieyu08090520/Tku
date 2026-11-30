
document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    const config = window.ECO_CONFIG;

    const stations = config.stations;

    const CAMPUS = config.campus;

    const KEY = "eco-campus-six-stations";

    const status = $("mapStatus");

    if (typeof L === "undefined") {
        status.textContent = "地圖載入失敗，請檢查網路。";
        return;
    }

    let coords = {};

    stations.forEach(s => {
        coords[s.id] = s.coords;
    });

    try {

        const saved = JSON.parse(
            localStorage.getItem(KEY) || "{}"
        );

        stations.forEach(s => {

            const point = saved[s.id];

            if (
                Array.isArray(point) &&
                point.length === 2 &&
                point.every(Number.isFinite) &&
                Math.abs(point[0]) <= 90 &&
                Math.abs(point[1]) <= 180
            ) {
                coords[s.id] = point;
            }

        });

    } catch (error) {
        console.warn(error);
    }

    const map = L.map("campusMap")
        .setView(CAMPUS, 17);

    L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }
    ).addTo(map);

    L.control.scale({
        imperial: false
    }).addTo(map);

    const markers = L.layerGroup().addTo(map);

    let position = null;
    let userMarker = null;
    let accuracyCircle = null;
    let watchId = null;
    let picking = null;

    function render() {

        markers.clearLayers();

        $("stationCards").replaceChildren();

        stations.forEach(station => {

            const point = coords[station.id];

            const link =
                `learning.html?station=${station.id}#observe`;

            if (point) {

                const icon = L.divIcon({
                    className: "eco-marker",
                    html: `
                        <div class="station-marker"
                             style="background:${station.color}">
                            ${station.number}
                        </div>
                    `,
                    iconSize: [36,36],
                    iconAnchor: [18,18]
                });

                L.marker(point, {icon})
                    .bindPopup(`
                        <b>${station.name}</b>
                        <br>${station.place}
                        <br>${station.task}
                        <br>
                        <a href="${link}">
                            前往觀察紀錄
                        </a>
                    `)
                    .addTo(markers);

            }

            const card =
                document.createElement("article");

            card.className = "station-card";

            const distance =
                position && point
                ? Math.round(map.distance(position,point))
                : null;

            card.innerHTML = `

                <h3>
                    ${station.icon}
                    ${station.number}｜
                    ${station.name}
                </h3>

                <p class="station-place">
                    📍 ${station.place}
                </p>

                <p>${station.task}</p>

                <p class="station-coordinate">
                    ${
                        point
                        ? point.map(n => n.toFixed(6)).join(", ")
                        : "待場勘確認座標"
                    }
                </p>

                <p>
                    ${
                        distance !== null
                        ? `直線距離：${distance} 公尺`
                        : "尚未取得距離"
                    }
                </p>

                <button type="button"
                        ${point ? "" : "disabled"}>
                    在地圖上查看
                </button>

                <a class="btn" href="${link}">
                    前往觀察紀錄
                </a>

            `;

            card.querySelector("button").onclick = () => {

                if (point) {

                    map.flyTo(point, 19);

                    $("campusMap").scrollIntoView({
                        behavior: "smooth"
                    });

                }

            };

            $("stationCards").appendChild(card);

        });

    }

    stations.forEach(station => {

        const option =
            document.createElement("option");

        option.value = station.id;

        option.textContent =
            `${station.name}｜${station.place}`;

        $("surveyStation").appendChild(option);

    });

    $("locateMe").onclick = () => {

        if (!window.isSecureContext) {

            status.textContent =
                "手機定位需要 HTTPS 網址。";

            return;

        }

        if (!navigator.geolocation) {

            status.textContent =
                "此瀏覽器不支援定位。";

            return;

        }

        if (watchId !== null) {

            if (position) {
                map.setView(position,18);
            }

            return;

        }

        status.textContent = "正在取得位置…";

        watchId = navigator.geolocation.watchPosition(

            p => {

                const first = position === null;

                position = [
                    p.coords.latitude,
                    p.coords.longitude
                ];

                if (!userMarker) {

                    userMarker = L.circleMarker(
                        position,
                        {
                            radius: 9,
                            color: "white",
                            weight: 3,
                            fillColor: "#4285f4",
                            fillOpacity: 1
                        }
                    ).addTo(map);

                } else {

                    userMarker.setLatLng(position);

                }

                if (!accuracyCircle) {

                    accuracyCircle = L.circle(
                        position,
                        {
                            radius: p.coords.accuracy,
                            color: "#4285f4",
                            fillOpacity: 0.12
                        }
                    ).addTo(map);

                } else {

                    accuracyCircle
                        .setLatLng(position)
                        .setRadius(p.coords.accuracy);

                }

                status.textContent =
                    "定位成功｜精度約 " +
                    Math.round(p.coords.accuracy) +
                    " 公尺";

                if (first) {
                    map.setView(position,18);
                }

                render();

            },

            error => {

                status.textContent = ({
                    1: "請允許位置權限。",
                    2: "無法取得位置。",
                    3: "定位逾時，請重新嘗試。"
                })[error.code] || "定位失敗";

            },

            {
                enableHighAccuracy: true,
                timeout: 20000,
                maximumAge: 0
            }

        );

    };

    function stopLocation() {

        if (watchId !== null) {

            navigator.geolocation.clearWatch(watchId);

            watchId = null;

        }

        if (userMarker) {
            map.removeLayer(userMarker);
            userMarker = null;
        }

        if (accuracyCircle) {
            map.removeLayer(accuracyCircle);
            accuracyCircle = null;
        }

        position = null;

        status.textContent = "已停止定位。";

        render();

    }

    $("stopLocate").onclick = stopLocation;

    $("backCampus").onclick = () => {

        map.flyTo(CAMPUS,17);

    };

    $("showStations").onclick = () => {

        const points =
            Object.values(coords).filter(Boolean);

        if (!points.length) {

            status.textContent = "請先完成場勘設定。";

            return;

        }

        map.fitBounds(points, {
            padding: [40,40],
            maxZoom: 18
        });

    };

    function saveStation(id,point) {

        coords[id] = point.map(
            n => Number(n.toFixed(6))
        );

        try {

            localStorage.setItem(
                KEY,
                JSON.stringify(coords)
            );

            status.textContent =
                "已儲存本機觀察站位置。";

        } catch (error) {

            status.textContent =
                "座標已設定，但本機儲存失敗。";

        }

        render();

        map.flyTo(coords[id],19);

    }

    $("saveStation").onclick = () => {

        if (!position) {

            alert("請先取得目前 GPS 位置。");

            return;

        }

        if (confirm("確定使用目前位置？")) {

            saveStation(
                $("surveyStation").value,
                position
            );

        }

    };

    $("pickStation").onclick = () => {

        picking = $("surveyStation").value;

        status.textContent =
            "請點選地圖上的實際觀察站位置。";

        $("campusMap").scrollIntoView({
            behavior: "smooth"
        });

    };

    map.on("click", event => {

        if (!picking) return;

        const id = picking;

        picking = null;

        if (!confirm("確定使用此座標？")) return;

        saveStation(id, [
            event.latlng.lat,
            event.latlng.lng
        ]);

    });

    $("exportStations").onclick = () => {

        const output = $("stationExport");

        output.hidden = false;

        output.value =

            "window.ECO_CONFIG.stations.forEach(s => {\n" +

            "    const coords = " +
            JSON.stringify(coords,null,4) +
            ";\n" +

            "    s.coords = coords[s.id];\n" +

            "});";

        output.select();

        status.textContent =
            "請複製產生的程式碼，貼到 config.js 最下方。";

    };

    $("resetStations").onclick = () => {

        if (!confirm("確定清除本機設定？")) return;

        try {
            localStorage.removeItem(KEY);
        } catch (error) {
            console.warn(error);
        }

        stations.forEach(s => {
            coords[s.id] = s.coords;
        });

        render();

        status.textContent = "已恢復預設座標。";

    };

    window.addEventListener(
        "pagehide",stopLocation
    );

    window.addEventListener("resize", () => {
        map.invalidateSize();
    });

    render();

});
