import Link from 'next/link';

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="logo">📚 나의 책장</Link>
        <nav>
          <Link href="/">책 목록</Link>
          <Link href="/about">소개</Link>
        </nav>
      </div>
    </header>
  );
}
