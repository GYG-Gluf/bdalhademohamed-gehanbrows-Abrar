import { geolocation } from '@vercel/edge';

export default function middleware(request: Request) {
  const { country } = geolocation(request);

  // السماح بفتح الموقع في حالة البرمجة المحلية (Localhost) لأن الدولة بتكون غير معروفة
  if (!country) {
    return; // بيكمل تحميل الموقع عادي
  }

  // قائمة الدول المسموح ليها تفتح الموقع (شيلنا مصر عشان نختبر الحظر)
  const allowedCountries = ['SA', 'AE', 'KW', 'BH', 'QA'];

  if (!allowedCountries.includes(country)) {
    const html = `<!DOCTYPE html>
    <html lang="ar" dir="rtl">
      <head>
        <meta charset="utf-8">
        <title>مراكز جيهان الفارس</title>
        <style>
          body { 
            display: flex; 
            justify-content: center; 
            align-items: center; 
            height: 100vh; 
            margin: 0;
            background-color: #0f172a;
            color: #c5a880;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            text-align: center; 
          }
          .container {
            padding: 2rem;
            border: 1px solid rgba(197, 168, 128, 0.3);
            border-radius: 1.5rem;
            max-width: 90%;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          }
          h1 { font-size: 1.5rem; line-height: 1.6; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>عذراً، هذا الموقع مخصص للعملاء داخل المملكة العربية السعودية والخليج فقط.</h1>
        </div>
      </body>
    </html>`;

    return new Response(html, {
      status: 403,
      headers: { 'content-type': 'text/html; charset=utf-8' }
    });
  }
}

// تطبيق الحظر على كل صفحات الموقع
export const config = {
  matcher: '/(.*)',
};