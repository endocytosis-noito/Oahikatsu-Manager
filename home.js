window.onload = function() {
    // グッズ合計
    const goodsList = JSON.parse(localStorage.getItem('goodsList')) || [];
    let goodsTotal = 0;
    goodsList.forEach(goods => {
        goodsTotal += Number(goods.price);
    });
    document.getElementById('goodsTotalPrice').textContent = goodsTotal.toLocaleString() + '円';

    // チケット合計
    const ticketList = JSON.parse(localStorage.getItem('ticketList')) || [];
    let ticketTotal = 0;
    ticketList.forEach(ticket => {
        ticketTotal += Number(ticket.price);
    });
    document.getElementById('ticketTotalPrice').textContent = ticketTotal.toLocaleString() + '円';

    // 合計支出
    const totalExpense = goodsTotal + ticketTotal;
    document.querySelector('.total-amount').textContent = totalExpense.toLocaleString() + '円';

    // 統計の反映
    document.getElementById('goodsCount').textContent = goodsList.length + '個';
    document.getElementById('eventCount').textContent = ticketList.length + '回';
    document.getElementById('applyCount').textContent = (JSON.parse(localStorage.getItem('applyList')) || []).length + '個';

    // 重要なお知らせ自動表示（カードのみ表示）
    const notificationList = [];

    // チケットの締切（イベント日）まで7日以内
    ticketList.forEach(ticket => {
        if (ticket.eventDate) {
            const today = new Date();
            const eventDate = new Date(ticket.eventDate);
            const diffDays = Math.ceil((eventDate - today) / (1000 * 60 * 60 * 24));
            if (diffDays >= 0 && diffDays <= 7) {
                notificationList.push({
                    text: `${ticket.name} まであと${diffDays}日`,
                    date: ticket.eventDate
                });
            }
        }
    });

    // 申込管理の入金締切まで7日以内
    const applyList = JSON.parse(localStorage.getItem('applyList')) || [];
    applyList.forEach(apply => {
        if (apply.paymentDeadline) {
            const today = new Date();
            const paymentDeadline = new Date(apply.paymentDeadline);
            const diffDays = Math.ceil((paymentDeadline - today) / (1000 * 60 * 60 * 24));
            if (diffDays >= 0 && diffDays <= 7) {
                notificationList.push({
                    text: `${apply.eventName} 入金締切まであと${diffDays}日`,
                    date: apply.paymentDeadline
                });
            }
        }
    });

    // 新着申込（過去3日以内に追加されたもの）
    applyList.forEach(apply => {
        if (apply.addedDate) {
            const today = new Date();
            const addedDate = new Date(apply.addedDate);
            const diffDays = Math.ceil((today - addedDate) / (1000 * 60 * 60 * 24));
            if (diffDays >= 0 && diffDays <= 3) {
                notificationList.push({
                    text: `${apply.eventName} の申込が追加されました`,
                    date: apply.addedDate
                });
            }
        }
    });

    // カード形式のみ表示
    const notificationListDiv = document.querySelector('.notification-list');
    notificationListDiv.innerHTML = ''; // 既存通知をクリア

    notificationList.sort((a, b) => new Date(a.date) - new Date(b.date)); // 日付順
    notificationList.forEach(info => {
        // 日付種別を判定
        let label = '';
        if (info.text.includes('イベント日')) {
            label = 'イベント日';
        } else if (info.text.includes('入金締切')) {
            label = '入金日';
        } else if (info.text.includes('申込が追加')) {
            label = '申込日';
        } else {
            label = '日付';
        }

        const card = document.createElement('div');
        card.className = 'notification-item-card';
        card.innerHTML = `
            <div class="notification-item-content">
                <p>${info.text}</p>
                <small><span class="date-label">${label}</span> ${info.date}</small>
            </div>
        `;
        notificationListDiv.appendChild(card);
    });

    // 申込情報ダッシュボードに申込内容を反映
    const applicationListDiv = document.querySelector('.application-list');
    applicationListDiv.innerHTML = ''; // 既存内容をクリア

    applyList.forEach(apply => {
        const item = document.createElement('div');
        item.className = 'application-item';
        item.innerHTML = `
            <div class="item-info">
                <h3>${apply.eventName}</h3>
                <p>${apply.saleType}</p>
                <small>
                    当落発表: ${apply.lotteryDate ? apply.lotteryDate : '-'}　
                    入金締切: ${apply.paymentDeadline ? apply.paymentDeadline : '-'}
                </small>
            </div>
            <div class="item-actions">
                <span class="status">${apply.status ? apply.status : '申込済'}</span>
            </div>
        `;
        applicationListDiv.appendChild(item);
    });
};