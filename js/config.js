
window.ECO_CONFIG = {

    pre: "https://docs.google.com/forms/d/e/1FAIpQLSfOnN-sJVg8VLbKdp14aAvWIhJNgdqpa_oYLGNfxS9dMRtaNw/viewform",

    observe: "https://docs.google.com/forms/d/e/1FAIpQLSc8bVMzBWiqoYZoS6J2gPtAAblQ7KNXUaKhsTSTPCaSH4m0jQ/viewform",

    post: "https://docs.google.com/forms/d/e/1FAIpQLSf0DbdQ-r66_QeSHptn_KrVcU6DJkO2_8egfGjnRwhXxuJM9w/viewform",

    feedback: "https://docs.google.com/forms/d/e/1FAIpQLScGWK-ZyI1M6DiwV5i0gp2J3V1ArGXy6qVuVFp54rebyO3i7g/viewform",

    mapEmbed: "",

    species: [],

    // 淡江大學校園中心
    campus: [25.17506, 121.44988],

    // 六個觀察站初始參考座標
    stations: [

        {
            id: "grass",
            number: 1,
            name: "草地觀察站",
            value: "草地",
            place: "牧羊草坪",
            icon: "🌱",
            color: "#43864b",

            coords: [25.1738881, 121.4501551],

            task: "觀察草地植物、昆蟲及環境溫度。",

            items: [
                "觀察草地植物外觀",
                "記錄昆蟲活動",
                "測量草地環境溫度"
            ]
        },

        {
            id: "shade",
            number: 2,
            name: "樹蔭觀察站",
            value: "樹蔭",
            place: "福園",
            icon: "🌳",
            color: "#245b40",

            coords: [25.1761894, 121.4498592],

            task: "觀察樹木、遮蔭程度及微棲地。",

            items: [
                "觀察樹木葉片",
                "記錄樹冠遮蔭情形",
                "測量樹蔭環境溫度"
            ]
        },

        {
            id: "pavement",
            number: 3,
            name: "鋪面觀察站",
            value: "鋪面",
            place: "宮燈大道",
            icon: "🧱",
            color: "#77745e",

            coords: [25.174463, 121.449023],

            task: "觀察人工鋪面及日照環境。",

            items: [
                "辨識鋪面材質",
                "記錄日照情形",
                "測量鋪面環境溫度"
            ]
        },

        {
            id: "water",
            number: 4,
            name: "水域觀察站",
            value: "水域",
            place: "水舞廣場",
            icon: "💧",
            color: "#3989ba",

            coords: [25.1744927, 121.4499849],

            task: "觀察水域環境及周圍生態。",

            items: [
                "觀察水體狀況",
                "記錄水域周圍植物",
                "觀察可能出現的生物"
            ]
        },

        {
            id: "flower",
            number: 5,
            name: "花卉觀察站",
            value: "花卉",
            place: "覺軒花園",
            icon: "🌸",
            color: "#b96a91",

            coords: [25.1738093, 121.4480498],

            task: "觀察花卉特徵及授粉昆蟲。",

            items: [
                "觀察花瓣顏色與形狀",
                "記錄昆蟲訪花行為",
                "拍攝花卉特徵"
            ]
        },

        {
            id: "slope",
            number: 6,
            name: "坡地觀察站",
            value: "坡地",
            place: "克難坡",
            icon: "⛰️",
            color: "#987348",

            coords: [25.1735517, 121.4474653],

            task: "觀察坡地地形及植物生長環境。",

            items: [
                "觀察坡地植物",
                "記錄坡度及遮蔭環境",
                "觀察土壤與排水情況"
            ]
        }

    ]

};
