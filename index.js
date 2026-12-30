const go = document.getElementById('go'), s = [...document.querySelectorAll('.stage')], st = document.getElementById('status'), names = s.map(e => e.querySelector('small').textContent);
go.onclick = async () => {
    go.disabled = true;
    s.forEach((e, i) => { e.className = 'stage'; e.querySelector('small').textContent = names[i] });
    for (const e of s) { e.classList.add('run'); st.textContent = 'Running ' + e.firstChild.textContent + '…'; await new Promise(r => setTimeout(r, 900)); e.className = 'stage done'; e.querySelector('small').textContent = '✓ Passed' }
    st.textContent = 'Deployed. All stages passed.'; go.textContent = 'Run it again'; go.disabled = false
};