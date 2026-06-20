let savings = JSON.parse(localStorage.getItem('mySavings')) || [];
let goalData = JSON.parse(localStorage.getItem('goalData')) || { name: "", date: "" };

document.getElementById('goal-name').value = goalData.name;
document.getElementById('target-date').value = goalData.date;

document.getElementById('goal-name').addEventListener('input', (e) => {
    goalData.name = e.target.value;
    localStorage.setItem('goalData', JSON.stringify(goalData));
});

document.getElementById('target-date').addEventListener('input', (e) => {
    goalData.date = e.target.value;
    localStorage.setItem('goalData', JSON.stringify(goalData));
});

function save() {
    localStorage.setItem('mySavings', JSON.stringify(savings));
    render();
}

function render() {
    const container = document.getElementById('savings-table');
    let html = `<table><tr><th>Date</th><th>Amount</th><th>Action</th></tr>`;
    let total = 0;
    
    savings.forEach((item, index) => {
        total += parseFloat(item.amount);
        html += `<tr>
            <td>${item.date}</td>
            <td>₱${parseFloat(item.amount).toLocaleString()}</td>
            <td class="actions">
                <button class="edit-btn" onclick="editEntry(${index})">✎</button>
                <button class="del-btn" onclick="deleteEntry(${index})">🗑</button>
            </td>
        </tr>`;
    });
    
    html += `</table>`;
    container.innerHTML = html;
    document.getElementById('total').innerText = `₱${total.toLocaleString()}`;
}

function addEntry() {
    const date = document.getElementById('date-input').value;
    const amount = document.getElementById('amount-input').value;
    if (date && amount) {
        savings.push({ date, amount });
        save();
        document.getElementById('date-input').value = '';
        document.getElementById('amount-input').value = '';
    }
}

function deleteEntry(index) {
    if(confirm("Delete this entry?")) {
        savings.splice(index, 1);
        save();
    }
}

function editEntry(index) {
    const newAmount = prompt("Enter new amount:", savings[index].amount);
    if (newAmount !== null) {
        savings[index].amount = newAmount;
        save();
    }
}

render();