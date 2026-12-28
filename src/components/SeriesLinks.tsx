/**
 * SCSC シリーズの相互リンク。ほかのサイトと同じ見た目にしている。
 * いま開いているサイトはリンクにせず、太字で示す。
 */
const SITES = [
  { id: 'kmty', name: 'キーマウひろば', note: 'キーボードとマウスのれんしゅうひろば（kmty-SCSC）', url: 'https://kmty.yythzy.com/' },
  { id: 'visc', name: 'コマンドずかん', note: 'VISC-SCSC', url: 'https://visc.yythzy.com/' },
  { id: 'viwty', name: 'vimずかん', note: 'VIWTY-SCSC', url: 'https://viwty.yythzy.com/' },
  { id: 'visl', name: 'LinuCコマンドノート', note: 'VISL-SCSC', url: 'https://visl.yythzy.com/' },
  { id: 'visa', name: 'アルゴリズムずかん', note: 'VISA-SCSC', url: 'https://visa.yythzy.com/' },
  { id: 'visp', name: 'ハンドシェイクずかん', note: 'VISP-SCSC', url: 'https://visp.yythzy.com/' },
] as const;

export function SeriesLinks({ current }: { current: (typeof SITES)[number]['id'] }) {
  return (
    <nav className="series" aria-label="SCSC シリーズのほかのサイト">
      <span className="series-label">SCSC シリーズ</span>
      {SITES.map((s) =>
        s.id === current ? (
          <span key={s.id} aria-current="page" title={s.note}>
            {s.name}
          </span>
        ) : (
          <a key={s.id} href={s.url} title={s.note}>
            {s.name}
          </a>
        ),
      )}
    </nav>
  );
}
