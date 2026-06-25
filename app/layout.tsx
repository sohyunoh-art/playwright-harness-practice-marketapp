import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/styles/global.css';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: '쇼핑 카트',
  description: 'Playwright E2E 테스트 하네스 학습용 쇼핑 카트 앱',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
