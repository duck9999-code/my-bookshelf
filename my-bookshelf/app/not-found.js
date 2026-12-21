import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <div className="empty-message">
        <h1>책을 찾을 수 없습니다.</h1>
        <p>존재하지 않는 책이거나 잘못된 주소입니다.</p>
        <Link className="primary" href="/">책 목록으로 돌아가기</Link>
      </div>
    </main>
  );
}
