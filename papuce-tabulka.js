document.addEventListener("DOMContentLoaded", function () {
  // Zobraz len na stránkach, kde je v breadcrumbs 'Vlnené papuče'
  var bc = document.querySelector('.breadcrumbs');
  if (!bc) return;
  var txt = bc.textContent || bc.innerText || '';
  if (!/Vlnené papuče/i.test(txt)) return;

  // Nájde miesto pre varianty
  var variants = document.querySelector('.mkv-pills') || document.querySelector('.simple-variants');
  if (!variants) return;

  // Vytvor tlačidlo
  var button = document.createElement('div');
  button.className = 'sg-open';
  button.innerHTML =
    `<svg viewBox="0 0 32 32" fill="none" style="vertical-align:middle;"><rect x="2" y="8" width="28" height="10" rx="5" stroke="#b49778" stroke-width="2" fill="#f8f3ec"/><rect x="8" y="13" width="2" height="5" rx="1" fill="#b49778"/><rect x="14" y="13" width="2" height="5" rx="1" fill="#b49778"/><rect x="20" y="13" width="2" height="5" rx="1" fill="#b49778"/></svg> Tabuľka veľkostí`;
  variants.parentNode.insertBefore(button, variants.nextSibling);

  // Vytvor modálne okno s tabuľkou
  var modal = document.createElement('div');
  modal.className = 'sg-mod';
  modal.style.display = 'none';
  modal.innerHTML = `
    <div class="sg-box">
      <button class="sg-close" aria-label="Zavrieť">&times;</button>
      <h2 style="color:#7a5e43;">Sprievodca veľkosťami obuvi</h2>
      <table>
        <thead>
          <tr>
            <th>Veľkosť (EU)</th>
            <th>Veľkosť (UK)</th>
            <th>Dĺžka (cm)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>36</td><td>3,5</td><td>24</td></tr>
          <tr><td>37</td><td>4,5</td><td>24,5</td></tr>
          <tr><td>38</td><td>5</td><td>25</td></tr>
          <tr><td>39</td><td>6</td><td>26</td></tr>
          <tr><td>40</td><td>6,5</td><td>26,5</td></tr>
          <tr><td>41</td><td>7,5</td><td>27</td></tr>
          <tr><td>42</td><td>8</td><td>28</td></tr>
          <tr><td>43</td><td>9</td><td>28,5</td></tr>
          <tr><td>44</td><td>9,5</td><td>29</td></tr>
          <tr><td>45</td><td>10,5</td><td>29,5</td></tr>
        </tbody>
      </table>
      <div style="text-align:center;margin:10px 0">
        <img src="https://www.matesko.sk/user/documents/upload/gallery/noha%20veľkosť%20papučiek.jpg" alt="Meranie nohy – veľkosť papučiek" style="max-width:90px;border-radius:6px;box-shadow:0 2px 6px rgba(0,0,0,0.13);">
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  // Štýly pre modal/tabuľku
  var style = document.createElement('style');
  style.innerHTML = `
  .sg-open {
    display: inline-flex; align-items: center; gap: 8px; margin: 18px 0 0 0;
    padding: 9px 16px 9px 14px; background: #f5eee7; color: #7a5e43;
    font-weight: 600; font-size: 18px; border: 2px solid #b49778;
    border-radius: 22px; cursor: pointer;
    box-shadow: 0 2px 10px 0 rgba(190,170,130,0.05);
    transition: background 0.18s, box-shadow 0.2s;
    position: relative;
  }
  .sg-open:hover {
    background: #e7dccb;
    box-shadow: 0 4px 20px 0 rgba(110,90,50,0.08);
    color: #543c24;
  }
  .sg-open svg { height: 22px; width: 22px; display: block; }
  .sg-mod {
    position: fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.45);display:none;align-items:center;justify-content:center;z-index:9999;
  }
  .sg-box {
    background: #fff; width: 90%; max-width: 380px; max-height: 92vh; padding: 18px 13px 17px 13px;
    border-radius: 10px; overflow-y: auto; position: relative;
    box-shadow: 0 5px 20px rgba(0,0,0,0.22);
  }
  .sg-close {
    position: absolute; top: 8px; right: 8px; font-size: 24px; border: none; background: none; cursor: pointer;
  }
  .sg-box table{width:100%;border-collapse:collapse;margin:10px 0;font-size:16px;}
  .sg-box th,.sg-box td{border:1px solid #e0d9ce;padding:6px;text-align:center;color:#333;}
  .sg-box th{background:#f8f3ec;font-weight:600;color:#7a5e43;}
  @media(max-width:600px){
    .sg-box{width:98vw;padding:7px;max-height:98vh}
    .sg-close{font-size:20px;top:4px;right:4px}
  }
  `;
  document.head.appendChild(style);

  // Funkcia pre otvorenie a zatvorenie modalu
  button.addEventListener('click', function () {
    modal.style.display = 'flex';
  });
  modal.querySelector('.sg-close').addEventListener('click', function () {
    modal.style.display = 'none';
  });
  modal.addEventListener('click', function (e) {
    if (e.target === modal) modal.style.display = 'none';
  });
});
