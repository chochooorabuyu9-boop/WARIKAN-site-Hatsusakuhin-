document.getElementById('calcBtn').addEventListener('click', function() {
    // 1. 入力値の取得
    const totalAmount = parseInt(document.getElementById('totalAmount').value);
    const namesInput = document.getElementById('memberNames').value;
    const unit = parseInt(document.getElementById('roundUnit').value);

    // 2. 名前のリスト化（カンマで区切って空白を消す）
    const members = namesInput.split(',').map(name => name.trim()).filter(name => name !== "");

    // 3. バリデーション（入力チェック）
    if (isNaN(totalAmount) || members.length === 0) {
        alert("金額とメンバー名を正しく入力してください！");
        return;
    }

    // 4. 割り勘計算
    const numPeople = members.length;
    // 1人あたりのベース金額（単位で切り捨て）
    const basePerPerson = Math.floor(totalAmount / numPeople / unit) * unit;
    // 端数の合計
    const totalRemainder = totalAmount - (basePerPerson * numPeople);

    // 5. 結果の表示準備
    document.getElementById('resultArea').classList.remove('hidden');
    document.getElementById('baseAmount').innerText = `1人あたり：${basePerPerson.toLocaleString()} 円`;
    document.getElementById('extraAmount').innerText = `端数の合計：${totalRemainder.toLocaleString()} 円`;
    document.getElementById('winnerMessage').innerText = "";

    // 6. ルーレット演出
    let count = 0;
    const display = document.getElementById('rouletteDisplay');
    const interval = setInterval(() => {
        // ランダムに名前を表示させてルーレットっぽく見せる
        display.innerText = members[Math.floor(Math.random() * numPeople)];
        count++;

        if (count > 20) { // 20回入れ替わったら停止
            clearInterval(interval);
            const winner = members[Math.floor(Math.random() * numPeople)];
            display.innerText = `🎯 ${winner} さん！`;
            document.getElementById('winnerMessage').innerText = 
                `${winner} さんは、端数の ${totalRemainder.toLocaleString()} 円を追加で支払ってください！`;
        }
    }, 100);
});
