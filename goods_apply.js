// 【モーダル機能の実装】

// 1. 必要なHTML要素を取得
const modal = document.getElementById("addGoodsModal");
const openBtn = document.getElementById("addGoodsBtn");
const closeBtn = document.querySelector(".close-button");
const goodsGrid = document.querySelector(".goods-grid");
const form = document.getElementById("addGoodsForm");

// 2.「新しいグッズを追加」ボタンがクリックされた時の処理
openBtn.onclick = function() {
    editingIndex = null;
    form.reset();
    modal.style.display = "block"; // モーダルを表示する
}

// 3. 閉じるボタン (×) がクリックされた時の処理
closeBtn.onclick = function() {
    modal.style.display = "none"; // モーダルを非表示にする
}

// 4. モーダルの外側（黒い背景）がクリックされた時の処理
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none"; // モーダルを非表示にする
    }
}

// 5. フォームが送信された時の処理
let editingIndex = null; // 編集中のインデックス

function saveGoodsToStorage(goodsList) {
    localStorage.setItem('goodsList', JSON.stringify(goodsList));
}

function loadGoodsFromStorage() {
    const data = localStorage.getItem('goodsList');
    return data ? JSON.parse(data) : [];
}

// グッズ一覧の初期化
let goodsList = loadGoodsFromStorage();

// グッズカード表示関数
function renderGoodsCards() {
    goodsGrid.innerHTML = '';
    goodsList.forEach((goods, idx) => {
        const goodsCard = document.createElement('div');
        goodsCard.className = 'goods-card';
        goodsCard.innerHTML = `
            <div class="goods-info">
                <h4>${goods.name}</h4>
                <p class="price">${goods.price}円</p>
                <p class="date">${goods.date}</p>
                <div class="card-actions">
                    <button class="btn btn-secondary edit-btn">編集</button>
                    <button class="btn btn-danger delete-btn">削除</button>
                </div>
            </div>
        `;
        // 編集ボタン
        goodsCard.querySelector('.edit-btn').onclick = function() {
            editingIndex = idx;
            document.getElementById("goodsName").value = goods.name;
            document.getElementById("goodsPrice").value = goods.price;
            document.getElementById("purchaseDate").value = goods.date;
            modal.style.display = "block";
        };
        // 削除ボタン
        goodsCard.querySelector('.delete-btn').onclick = function() {
            goodsList.splice(idx, 1);
            saveGoodsToStorage(goodsList);
            renderGoodsCards();
        };
        goodsGrid.appendChild(goodsCard);
    });
}

// 初期表示
renderGoodsCards();

// 登録処理
form.onsubmit = function(event) {
    event.preventDefault();
    const name = document.getElementById("goodsName").value;
    const price = document.getElementById("goodsPrice").value;
    const date = document.getElementById("purchaseDate").value;
    if (editingIndex !== null) {
        goodsList[editingIndex] = { name, price, date };
    } else {
        goodsList.push({ name, price, date });
    }
    saveGoodsToStorage(goodsList);
    renderGoodsCards();
    modal.style.display = "none";
    form.reset();
};