import type { Metadata } from 'next';
import './globals.css';
import TopStatusBar from '@/components/TopStatusBar';
import FooterStatus from '@/components/FooterStatus';
import ScanlineOverlay from '@/components/ScanlineOverlay';
import PageSlider from '@/components/PageSlider';
import ScrollIndicator from '@/components/ScrollIndicator';
import PageCounter from '@/components/PageCounter';

export const metadata: Metadata = {
  title: 'SCHINX STUDIOS — Creative Agency',
  description: 'Bold creative studio mixing newspaper, grunge, and pop aesthetics',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ScanlineOverlay />
        <TopStatusBar />
        <ScrollIndicator />
        <PageCounter />
        <PageSlider>
          {children}
        </PageSlider>
        <FooterStatus />
      </body>
    </html>
  );
}
