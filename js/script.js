(() => {
    const $ = id => document.getElementById(id);
    const cfg = window.ECO_CONFIG;
    const el = (tag, text = "") => {
        const node = document.createElement(tag);
        node.textContent = text;
        return node;
    };
    function safeUrl(value) {
        try {
            const url = new URL(value);
            return url.protocol === "https:" ? url.href : null;
        } catch (_) { return null; }
    }
    if ($("tasks")) {
        const tasks = [
            ["pre", "01 生態知識前測", "5 分鐘｜了解原有知識"],
            ["observe", "02 生態觀察紀錄", "實地探索｜使用 GPS 及照片建立圖鑑"],
            ["post", "03 生態知識後測", "5 分鐘｜檢視學習表現"],
            ["feedback", "04 學習回饋問卷", "5 分鐘｜分享使用心得"]
        ];
        for (const [key, title, desc] of tasks) {
            const card = el("article");
            card.append(el("h3", title), el("p", desc));
            const href = key === "observe" ? "#observe" : safeUrl(cfg?.[key]);
            if (href) {
                const link = el("a", key === "observe" ? "開始 GPS 觀察紀錄" : "開啟" + title.slice(3));
                link.className = "btn";
                link.href = href;
                if (key !== "observe") {
                    link.target = "_blank";
                    link.rel = "noopener noreferrer";
                }
                card.append(link);
            } else card.append(el("p", "尚未設定 Google 表單網址"));
            $("tasks").append(card);
        }
    }
    // 防止 Enter 觸發原生表單送出；正式提交由 cloud.js 處理。
    $("obsForm")?.addEventListener("submit", event => event.preventDefault());
    const questions = [
        ["哪種環境通常可減少陽光直射？", ["樹蔭", "無遮蔽鋪面", "開闊草地"], 0],
        ["如何公平比較環境溫度？", ["不同儀器", "相同時間與測量條件", "不記錄地點"], 1],
        ["觀察昆蟲應如何做？", ["破壞棲地", "任意捕捉", "保持距離並記錄"], 2]
    ];
    const quiz = $("quiz");
    if (!quiz) return;
    questions.forEach(([q, opts], i) => {
        const field = el("fieldset");
        field.append(el("legend", q));
        opts.forEach((option, j) => {
            const label = el("label");
            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "q" + i;
            radio.value = j;
            radio.required = true;
            label.append(radio, document.createTextNode(" " + option));
            field.append(label);
        });
        quiz.append(field);
    });
    const submit = el("button", "提交練習");
    submit.type = "submit";
    quiz.append(submit);
    quiz.addEventListener("submit", event => {
        event.preventDefault();
        const data = new FormData(quiz);
        const n = questions.filter((q, i) => Number(data.get("q" + i)) === q[2]).length;
        $("quizResult").textContent = `答對 ${n}/${questions.length} 題，${Math.round(n / questions.length * 100)} 分（非正式練習，不納入雲端成效統計）。`;
    });
})();
