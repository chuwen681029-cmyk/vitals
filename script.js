const STORAGE_KEY = 'healthRecords';

function loadRecords() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

function saveRecords(records) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function addRecord(data) {
    const records = loadRecords();
    records.unshift({
        id: Date.now(),
        timestamp: new Date().toLocaleString('zh-TW'),
        ...data
    });
    saveRecords(records);
    return records;
}

function deleteRecord(id) {
    const records = loadRecords().filter(r => r.id !== id);
    saveRecords(records);
    return records;
}

function queryRecords({ keyword = '', dateFrom = '', dateTo = '' } = {}) {
    return loadRecords().filter(r => {
        const kw = keyword.trim().toLowerCase();
        const matchKeyword = !kw || [r.heartRate, r.bloodPressure, r.bodyTemp, r.respRate]
            .some(v => String(v).toLowerCase().includes(kw));

        const ts = new Date(r.timestamp);
        const matchFrom = !dateFrom || ts >= new Date(dateFrom);
        const matchTo   = !dateTo   || ts <= new Date(dateTo + 'T23:59:59');

        return matchKeyword && matchFrom && matchTo;
    });
}

function renderRecords(records) {
    const tbody = document.querySelector('#recordsTable tbody');
    tbody.innerHTML = '';

    if (records.length === 0) {
        const row = tbody.insertRow();
        const cell = row.insertCell();
        cell.colSpan = 6;
        cell.textContent = '📭 尚無紀錄，請新增第一筆資料';
        row.className = 'empty-row';
        return;
    }

    records.forEach(r => {
        const row = tbody.insertRow();
        [r.timestamp, r.heartRate, r.bloodPressure, r.bodyTemp, r.respRate].forEach(val => {
            row.insertCell().textContent = val;
        });

        const actionCell = row.insertCell();
        const btn = document.createElement('button');
        btn.textContent = '🗑 刪除';
        btn.className = 'delete-btn';
        btn.addEventListener('click', () => {
            if (!confirm('確定要刪除這筆紀錄？')) return;
            const updated = deleteRecord(r.id);
            renderRecords(applyFilter(updated));
        });
        actionCell.appendChild(btn);
    });
}

function applyFilter(records) {
    return queryRecords({
        keyword:  document.getElementById('searchKeyword').value,
        dateFrom: document.getElementById('dateFrom').value,
        dateTo:   document.getElementById('dateTo').value,
    }).filter(r => records.some(rec => rec.id === r.id));
}

function getFilteredRecords() {
    return queryRecords({
        keyword:  document.getElementById('searchKeyword').value,
        dateFrom: document.getElementById('dateFrom').value,
        dateTo:   document.getElementById('dateTo').value,
    });
}

document.getElementById('healthForm').addEventListener('submit', e => {
    e.preventDefault();
    addRecord({
        heartRate:     document.getElementById('heartRate').value,
        bloodPressure: document.getElementById('bloodPressure').value,
        bodyTemp:      document.getElementById('bodyTemp').value,
        respRate:      document.getElementById('respRate').value,
    });
    e.target.reset();
    renderRecords(getFilteredRecords());
});

document.getElementById('searchForm').addEventListener('input', () => {
    renderRecords(getFilteredRecords());
});

document.getElementById('clearSearch').addEventListener('click', () => {
    document.getElementById('searchForm').reset();
    renderRecords(loadRecords());
});

function downloadJSON() {
    const records = loadRecords();
    const blob = new Blob([JSON.stringify(records, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vitals.json';
    a.click();
    URL.revokeObjectURL(url);
}

document.getElementById('downloadBtn').addEventListener('click', downloadJSON);

// 初始渲染
renderRecords(loadRecords());
