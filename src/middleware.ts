// تحديد الصفحات اللي هيتطبق عليها الحظر (الموقع بالكامل)
export const config = {
  matcher: '/(.*)',
};

export default function middleware(req: Request) {
  // استخراج كود الدولة للزائر من سيرفرات Vercel
  const country = req.headers.get('x-vercel-ip-country') || 'UNKNOWN';

  // قائمة الدول المسموح ليها تفتح الموقع (شيلنا مصر EG عشان التيست)
  const allowedCountries = ['SA', 'AF', 'KW', 'BH', 'QA'];

  // السماح بفتح الموقع لو الدولة مسموحة أو مجهولة (عشان جهازك)
  if (country === 'UNKNOWN' || allowedCountries.includes(country)) {
    return; // يكمل عادي ويفتح الموقع
  }

  // لو الزائر مش من الدول المسموحة، طلعله رسالة الحظر
  const html = `
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="utf-8">
      <title>عذراً</title>
      <style>
        body { background-color: #0f172a; color: #c5a880; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; text-align: center; }
        .container { padding: 2rem; border: 1px solid rgba(197, 168, 128, 0.3); border-radius: 1.5rem; max-width: 90%; margin: 100px auto; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
        h1 { font-size: 1.5rem; line-height: 1.6; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>عذراً، هذا الموقع مخصص للعملاء داخل المملكة العربية السعودية فقط.</h1>
      </div>
    </body>
    </html>
  `;

  return new Response(html, {
    status: 403,
    headers: { 'content-type': 'text/html; charset=utf-8' }
  });
}