import Header from '@/components/Header';
import './globals.css';

export const metadata = {
  title: { default: '나의 책장', template: '%s | 나의 책장' },
  description: '나만의 소중한 책과 독서 현황을 기록하는 공간입니다.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
