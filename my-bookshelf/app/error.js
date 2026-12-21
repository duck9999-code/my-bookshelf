'use client';

export default function Error({ retry, reset }) {
  return (
    <main className="empty-message">
      <h2>책 정보를 불러오지 못했습니다.</h2>
      <button className="primary" onClick={() => retry ? retry() : reset()}>다시 시도</button>
    </main>
  );
}
