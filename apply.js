// モーダル表示・非表示
const modal = document.getElementById("addApplyModal");
const openBtn = document.getElementById("openModalBtn");
const closeBtn = document.querySelector(".close-button");
const cardsContainer = document.getElementById("applicationCards");
const form = document.getElementById("addApplyForm");

function saveApplicationsToStorage(applyList) {
    localStorage.setItem('applyList', JSON.stringify(applyList));
}

function loadApplicationsFromStorage() {
    const data = localStorage.getItem('applyList');
    return data ? JSON.parse(data) : [];
}

let applyList = loadApplicationsFromStorage();
let editingIndex = null; // 編集中のインデックス

function renderApplyCards() {
    cardsContainer.innerHTML = '';
    applyList.forEach((apply, idx) => {
        const card = document.createElement("div");
        card.className = "application-card card";
        card.innerHTML = `
            <div class="app-card-header">
                <div class="app-title">
                    <h4>${apply.eventName}</h4>
                    <p>${apply.saleType}</p>
                </div>
                <div class="app-card-actions">
                    <a href="#" class="edit-btn"><i class="fas fa-pen"></i></a>
                    <a href="#" class="delete-btn"><i class="fas fa-trash-alt"></i></a>
                </div>
            </div>
            <div class="app-card-body">
                <div class="info-block">
                    <label>当落発表日</label>
                    <p>${apply.lotteryDate}</p>
                </div>
                <div class="info-block">
                    <label>入金締切日</label>
                    <p>${apply.paymentDeadline}</p>
                </div>
            </div>
            <div class="app-card-footer">
                <label>ステータス</label>
                <select class="status-select">
                    <option value="申込済" ${apply.status === "申込済" ? "selected" : ""}>申込済</option>
                    <option value="当選" ${apply.status === "当選" ? "selected" : ""}>当選</option>
                    <option value="落選" ${apply.status === "落選" ? "selected" : ""}>落選</option>
                </select>
                <button class="btn btn-update">更新</button>
            </div>
        `;
        // 更新ボタンのイベント
        card.querySelector('.btn-update').onclick = function() {
            const status = card.querySelector('.status-select').value;
            applyList[idx].status = status;
            saveApplicationsToStorage(applyList);
            renderApplyCards();
        };
        // 編集アイコン
        card.querySelector('.edit-btn').onclick = function(e) {
            e.preventDefault();
            editingIndex = idx;
            document.getElementById("eventName").value = apply.eventName;
            document.getElementById("saleType").value = apply.saleType;
            document.getElementById("lotteryDate").value = apply.lotteryDate;
            document.getElementById("paymentDeadline").value = apply.paymentDeadline;
            modal.style.display = "block";
        };
        // 削除アイコン
        card.querySelector('.delete-btn').onclick = function(e) {
            e.preventDefault();
            applyList.splice(idx, 1);
            saveApplicationsToStorage(applyList);
            renderApplyCards();
        };
        cardsContainer.appendChild(card);
    });
}

openBtn.onclick = function() {
    editingIndex = null; // 新規登録時はnull
    form.reset();
    modal.style.display = "block";
};
closeBtn.onclick = function() {
    modal.style.display = "none";
};
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};

form.onsubmit = function(event) {
    event.preventDefault();
    const eventName = document.getElementById("eventName").value;
    const saleType = document.getElementById("saleType").value;
    const lotteryDate = document.getElementById("lotteryDate").value;
    const paymentDeadline = document.getElementById("paymentDeadline").value;
    const addedDate = new Date().toISOString().slice(0, 10); // 申込追加日

    if (editingIndex !== null) {
        // 編集時
        applyList[editingIndex] = { eventName, saleType, lotteryDate, paymentDeadline, addedDate };
    } else {
        // 新規登録
        applyList.push({ eventName, saleType, lotteryDate, paymentDeadline, addedDate });
    }
    saveApplicationsToStorage(applyList);
    renderApplyCards();
    modal.style.display = "none";
    form.reset();
};

renderApplyCards();