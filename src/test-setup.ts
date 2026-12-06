// Node 22.4 以降は Web Storage（localStorage / sessionStorage）をグローバルに持つ。
// Node 25 以降は既定で有効になり、--localstorage-file を指定しないと undefined を返す。
// Vitest の jsdom 環境は、Node のグローバルに既にあるキーを jsdom の値で上書きしないため、
// テスト中の localStorage が Node 側の undefined のままになってしまう。
// ここで jsdom の Storage を明示的にグローバルへ差し込むのだ。
type JsdomHolder = { jsdom?: { window: Window } };

const dom = (globalThis as unknown as JsdomHolder).jsdom;

if (dom) {
  for (const key of ["localStorage", "sessionStorage"] as const) {
    Object.defineProperty(globalThis, key, {
      get: () => dom.window[key],
      configurable: true,
    });
  }
}
