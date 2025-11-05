export const metadata = {
  title: '404 - الموقع قيد التطوير',
  description: 'الموقع قيد التطوير حالياً - الرجاء العودة قريباً',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
