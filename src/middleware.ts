import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  // السماح بفتح الموقع أثناء البرمجة على جهازك (Localhost)
  if (process.env.NODE_ENV === 'development') {
    return NextResponse.next();
  }

  // استخراج كود الدولة للزائر (لو البوت مخفي بيتم اعتباره مجهول)
  const country = req.geo?.country || 'UNKNOWN';
  
  // قائمة الدول المسموح ليها تفتح الموقع
  const allowedCountries = ['SA', 'EG', 'AE', 'KW', 'BH', 'QA'];

  // لو الزائر مش من الدول دي، طلعله رسالة الحظر
  if (!allowedCountries.includes(country)) {
    return new NextResponse(
      `<!DOCTYPE html>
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
              background-color: #0f172a; /* لون الميدنايت الخاص بالمركز */
              color: #c5a880; /* اللون الذهبي */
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
            <h1>عذراً، هذا الموقع مخصص للعملاء داخل المملكة العربية السعودية فقط.</h1>
          </div>
        </body>
      </html>`,
      { 
        status: 403, 
        headers: { 'content-type': 'text/html; charset=utf-8' } 
      }
    );
  }

  // لو الزائر من الدول المسموحة، يكمل عادي ويفتح الموقع
  return NextResponse.next();
}

// تحديد الصفحات اللي هيتطبق عليها الحظر (الموقع بالكامل)
export const config = {
  matcher: '/:path*',
};