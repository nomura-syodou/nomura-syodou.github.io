// template はページ移動のたびに作り直されるため、移動時にふわっと表示できる。
// SSG でもそのまま動作する（CSS アニメーションのみ・JS 不要）。
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
