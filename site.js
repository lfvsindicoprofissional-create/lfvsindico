document.querySelectorAll('.form').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(f), v = k => (d.get(k) || '').trim();
  const linhas = ['Olá, Luís Fernando. Gostaria de uma proposta de síndico profissional.', 'Nome: ' + v('nome')];
  if (v('condominio')) linhas.push('Condomínio: ' + v('condominio'));
  linhas.push('Cidade: ' + v('cidade'));
  if (v('unidades')) linhas.push('Unidades: ' + v('unidades'));
  linhas.push(v('mensagem'));
  const texto = encodeURIComponent(linhas.join('\n'));
  const { zap, mail } = f.dataset, nota = f.querySelector('.nota');
  if (zap) { nota.textContent = 'Abrindo o WhatsApp com sua mensagem.'; location.href = `https://wa.me/${zap}?text=${texto}`; }
  else if (mail) {
    nota.textContent = `Abrindo seu e-mail. Se nada acontecer, escreva para ${mail}.`;
    location.href = `mailto:${mail}?subject=${encodeURIComponent('Pedido de proposta')}&body=${texto}`;
  } else nota.textContent = 'Pedido não enviado: o canal de contato deste site ainda não foi configurado.';
}));
document.querySelectorAll('[role=tablist]').forEach(l => {
  const abas = [...l.querySelectorAll('[role=tab]')];
  const ir = (aba, foco) => abas.forEach(a => {
    const on = a === aba;
    a.setAttribute('aria-selected', on); a.tabIndex = on ? 0 : -1;
    document.getElementById(a.getAttribute('aria-controls')).classList.toggle('on', on);
    if (on && foco) a.focus();
  });
  document.documentElement.classList.add('js'); ir(abas[0]);
  abas.forEach((a, i) => {
    a.onclick = () => { ir(a); if (matchMedia('(max-width:900px)').matches) l.nextElementSibling.scrollIntoView({ block: 'nearest' }); };
    a.onkeydown = e => { const p = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (p) { e.preventDefault(); ir(abas[(i + p + abas.length) % abas.length], true); } };
  });
});
