import { Link } from 'react-router-dom';

export function GraphPage() {
  return (
    <main>
      <h1>グラフページ</h1>
      <p>体重や摂取カロリーの推移をグラフで表示します。</p>
      <p>
        <Link to="/">トップページへ戻る</Link>
      </p>
    </main>
  );
}
