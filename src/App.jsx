import React, { useEffect, useMemo, useState } from 'react';

const themes = [
  {
    key: 'white',
    label: '白',
    background: '#ffffff',
    text: '#0f172a',
    panel: '#f6f7fb',
    accent: '#0b6ae0',
  },
  {
    key: 'black',
    label: '黒',
    background: '#0b0d12',
    text: '#f8fafc',
    panel: '#131722',
    accent: '#4dabf7',
  },
  {
    key: 'blue',
    label: '青',
    background: '#0b6ae0',
    text: '#eaf3ff',
    panel: '#0f4fa8',
    accent: '#f8fafc',
  },
];

function App() {
  const [themeIndex, setThemeIndex] = useState(0);

  const theme = themes[themeIndex];
  const nextThemeLabel = useMemo(
    () => themes[(themeIndex + 1) % themes.length].label,
    [themeIndex],
  );

  useEffect(() => {
    document.body.setAttribute('data-theme', theme.key);
  }, [theme]);

  const handleThemeToggle = () => {
    setThemeIndex((current) => (current + 1) % themes.length);
  };

  return (
    <main className="app" aria-label="Hello World テーマ切替アプリ">
      <div className="badge">現在のテーマ: {theme.label}</div>
      <h1>Hello World</h1>
      <p className="lead">
        ボタンを押すたびに背景色が「白 → 黒 → 青」の順で切り替わります。背景に合わせて文字色も自動で変化し、視認性を保ちます。
      </p>
      <button className="toggle" type="button" onClick={handleThemeToggle}>
        背景を切り替え（次は {nextThemeLabel}）
      </button>
    </main>
  );
}

export default App;
