export function virtualCat() {
  return `<aside class="virtual-pet" data-state="idle" aria-label="Teman kucing virtual">
    <p class="virtual-pet-bubble" role="status" aria-live="polite" hidden></p>
    <div class="virtual-pet-panel" hidden>
      <button type="button" data-pet-action="feed" aria-label="Beri kucing makan"><span aria-hidden="true">♨</span><span>Makan</span></button>
      <button type="button" data-pet-action="play" aria-label="Ajak kucing bermain"><span aria-hidden="true">✦</span><span>Main</span></button>
      <button type="button" data-pet-action="sleep" aria-label="Buat kucing tidur"><span aria-hidden="true">☾</span><span>Tidur</span></button>
      <button type="button" data-pet-action="sound" aria-label="Nyalakan suara kucing" aria-pressed="false"><span data-pet-sound-icon aria-hidden="true">♪</span><span data-pet-sound-label>Suara mati</span></button>
      <button type="button" data-pet-action="hide" aria-label="Sembunyikan kucing"><span aria-hidden="true">×</span><span>Sembunyikan</span></button>
    </div>
    <button class="virtual-pet-menu" type="button" aria-label="Buka kontrol kucing" aria-expanded="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>
    </button>
    <button class="virtual-pet-character" type="button" aria-label="Sapa kucing atau seret untuk memindahkannya">
      <svg class="virtual-pet-art" viewBox="0 0 128 112" aria-hidden="true">
        <path class="cat-tail" d="M84 79c15 7 28-1 22-11-4-6-2-12 5-16" />
        <ellipse class="cat-body" cx="63" cy="78" rx="31" ry="25" />
        <path class="cat-leg cat-leg-left" d="M43 83v13h14V83" />
        <path class="cat-leg cat-leg-right" d="M68 83v13h15V82" />
        <path class="cat-ear" d="m38 36 4-23 19 17m7-1 20-16 4 25" />
        <path class="cat-head" d="M34 43c0-19 13-29 31-29s31 10 31 29-13 30-31 30-31-11-31-30Z" />
        <path class="cat-ear-inner" d="m46 31 1-10 10 9m15 0 10-9 2 11" />
        <g class="cat-eyes-open">
          <ellipse cx="52" cy="43" rx="3" ry="4.5" />
          <ellipse cx="77" cy="43" rx="3" ry="4.5" />
        </g>
        <g class="cat-eyes-happy">
          <path d="M47 44q5 6 10 0m15 0q5 6 10 0" />
        </g>
        <g class="cat-eyes-sleep">
          <path d="M47 44h10m15 0h10" />
        </g>
        <path class="cat-muzzle" d="M58 52q7-5 14 0-1 8-7 8t-7-8Z" />
        <path class="cat-nose" d="m61 51 4 3 4-3" />
        <path class="cat-whiskers" d="m44 53-12-3m12 8-12 2m52-7 12-3m-12 8 12 2" />
        <path class="cat-collar" d="M45 70q18 11 36 0" />
        <circle class="cat-bell" cx="64" cy="77" r="4" />
        <path class="cat-heart" d="M101 26c-5-5-12 2 0 11 12-9 5-16 0-11Z" />
        <text class="cat-sleep-mark" x="96" y="23">Zz</text>
      </svg>
    </button>
  </aside>
  <button class="virtual-pet-show" type="button" aria-label="Tampilkan kucing virtual" hidden>
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="16" cy="24" rx="5.5" ry="7.5" transform="rotate(-25 16 24)" />
      <ellipse cx="28" cy="17" rx="5.5" ry="7.5" transform="rotate(-8 28 17)" />
      <ellipse cx="41" cy="19" rx="5.5" ry="7.5" transform="rotate(13 41 19)" />
      <ellipse cx="51" cy="29" rx="5" ry="7" transform="rotate(28 51 29)" />
      <path d="M32 29c-8 0-15 10-15 19 0 6 6 10 15 10s15-4 15-10c0-9-7-19-15-19z" />
    </svg>
  </button>`
}
