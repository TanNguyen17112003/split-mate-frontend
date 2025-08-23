import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';
import { METADATA } from '@/utils/constants';
import ReactQueryProvider from '@/providers/ReactQueryProvider';
import AuthProvider from '@/providers/AuthProvider';
import CustomSnackbarProvider from '@/providers/CustomSnackbarProvider';

import './globals.css';

export const metadata: Metadata = {
  title: METADATA.title,
  description: METADATA.description
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <CustomSnackbarProvider>
          <AuthProvider>
            <NextIntlClientProvider messages={messages}>
              <ReactQueryProvider>{children}</ReactQueryProvider>
            </NextIntlClientProvider>
          </AuthProvider>
        </CustomSnackbarProvider>
      </body>
    </html>
  );
}
