import Link from 'next/link';

export const metadata = { title: '책장 소개' };

export default function About() {
  return (
    <main>
      <h1>책장 소개</h1>
      <section className="detail-card">
        <h2>나의 책장</h2>
        <p>장르별로 책을 찾아보고, 독서 상태와 별점을 기록할 수 있는 나만의 독서 공간입니다.</p>
        <p>새로운 책을 직접 추가하거나 삭제할 수 있으며, 독서 기록은 현재 브라우저에 저장됩니다.</p>
        <Link className="primary" href="/">책장으로 돌아가기</Link>
      </section>
    </main>
  );
}
