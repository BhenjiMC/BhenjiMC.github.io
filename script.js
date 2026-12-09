{
  const s = document.getElementById('gs');
  // My learning journey: change 'st' as I progress ('done', 'now' or 'goal')
  const steps = [
    {name:'The basics',     skills:'HTML · CSS · Python · SQL', st:'done'},
    {name:'Learning now',   skills:'Node.js · APIs',            st:'now'},
    {name:'Full-stack app', skills:'my goal',                   st:'goal'}
  ];
  const colour = {done:'#8fd3ff', now:'#ff5c8a', goal:'#ffffff'};
  const draw = () => {
    const W = s.clientWidth, H = s.clientHeight;
    if (!W || !H) return;
    const phone = W < 520;              // on phones the line goes top to bottom
    const n = steps.length;
    const pos = i => phone
      ? {x: 24, y: 24 + i * (H - 48) / (n - 1)}
      : {x: 80 + i * (W - 160) / (n - 1), y: H * 0.35};
    let o = '';

    // lines between the steps: solid if already reached, dotted if still to come
    for (let i = 0; i < n - 1; i++) {
      const a = pos(i), b = pos(i + 1);
      const future = steps[i + 1].st === 'goal';
      o += `<path${future ? ' class="future"' : ''} d="M${a.x} ${a.y}L${b.x} ${b.y}" stroke="#ffffff"/>`;
    }

    // the dots and their labels
    steps.forEach((step, i) => {
      const p = pos(i), c = colour[step.st];
      const dash = step.st === 'goal' ? ' stroke-dasharray="4 4"' : '';
      const fill = step.st === 'done' ? c : '#0a2540';
      o += `<circle cx="${p.x}" cy="${p.y}" r="10" fill="${fill}" stroke="${c}" stroke-width="3"${dash}/>`;

      const x = phone ? p.x + 34 : p.x, y = phone ? p.y - 2 : p.y + 42;
      const anchor = phone ? 'start' : 'middle';
      o += `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${c}" font-size="16">${step.name}`
        + `<tspan class="tag" x="${x}" dy="20">${step.skills}</tspan></text>`;
    });

    s.innerHTML = o;
  };
  if (s) new ResizeObserver(draw).observe(s);

  const f = document.getElementById('cf');
  const out = document.getElementById('sent');
  f.addEventListener('submit', e => {
    e.preventDefault();
    const n = document.getElementById('cname').value.trim();
    out.textContent = `Thanks${n ? ', ' + n : ''}! This is a demo form, so nothing was sent. On a real site, connect it to a form service such as Formspree.`;
    f.reset();
  });

  const cp = document.getElementById('cp');
  if (cp) cp.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById('em').textContent);
      cp.textContent = 'Copied';
    } catch (err) {
      cp.textContent = 'Select and copy';
    }
    setTimeout(() => { cp.textContent = 'Copy email'; }, 2000);
  });
}
