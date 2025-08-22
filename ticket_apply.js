// モーダル表示・非表示
const modal = document.getElementById("addTicketModal");
const openBtn = document.getElementById("addTicketBtn");
const closeBtn = document.querySelector(".close-button");
const ticketListSection = document.querySelector(".ticket-list-section");
const form = document.getElementById("addTicketForm");

function saveTicketsToStorage(ticketList) {
    localStorage.setItem('ticketList', JSON.stringify(ticketList));
}

function loadTicketsFromStorage() {
    const data = localStorage.getItem('ticketList');
    return data ? JSON.parse(data) : [];
}

let ticketList = loadTicketsFromStorage();
let editingIndex = null;

function renderTicketCards() {
    ticketListSection.innerHTML = '';
    ticketList.forEach((ticket, idx) => {
        const ticketCard = document.createElement('div');
        ticketCard.className = 'ticket-card card';
        ticketCard.innerHTML = `
            <div class="ticket-info">
                <h4>${ticket.name}</h4>
                <p class="price">¥${ticket.price}</p>
                <p class="date"><strong>当落日:</strong> ${ticket.lotteryDate}</p>
                <p class="date"><strong>入金日:</strong> ${ticket.paymentDate}</p>
                <p class="date"><strong>イベント日:</strong> ${ticket.eventDate}</p>
            </div>
            <div class="ticket-actions">
                <button class="btn btn-secondary edit-btn">編集</button>
                <button class="btn btn-danger delete-btn">削除</button>
            </div>
        `;
        // 編集ボタン
        ticketCard.querySelector('.edit-btn').onclick = function() {
            editingIndex = idx;
            document.getElementById("ticketName").value = ticket.name;
            document.getElementById("ticketPrice").value = ticket.price;
            document.getElementById("lotteryDate").value = ticket.lotteryDate;
            document.getElementById("paymentDate").value = ticket.paymentDate;
            document.getElementById("eventDate").value = ticket.eventDate;
            modal.style.display = "block";
        };
        // 削除ボタン
        ticketCard.querySelector('.delete-btn').onclick = function() {
            ticketList.splice(idx, 1);
            saveTicketsToStorage(ticketList);
            renderTicketCards();
        };
        ticketListSection.appendChild(ticketCard);
    });
}

openBtn.onclick = function() {
    editingIndex = null;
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
    const name = document.getElementById("ticketName").value;
    const price = document.getElementById("ticketPrice").value;
    const lotteryDate = document.getElementById("lotteryDate").value;
    const paymentDate = document.getElementById("paymentDate").value;
    const eventDate = document.getElementById("eventDate").value;
    if (editingIndex !== null) {
        ticketList[editingIndex] = { name, price, lotteryDate, paymentDate, eventDate };
    } else {
        ticketList.push({ name, price, lotteryDate, paymentDate, eventDate });
    }
    saveTicketsToStorage(ticketList);
    renderTicketCards();
    modal.style.display = "none";
    form.reset();
};

renderTicketCards();