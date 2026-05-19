function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function bodyToHtml(plainText: string): string {
  // Bo'sh qatorlar bilan paragraflarga ajratish, satr o'tkazishni <br> ga aylantirish
  const paragraphs = plainText.trim().split(/\n{2,}/);
  return paragraphs
    .map((p) => `<p style="margin:0 0 18px;font-size:16px;line-height:1.7;color:#ECE5D3;">${escapeHtml(p).replace(/\n/g, '<br/>')}</p>`)
    .join('');
}

const FOOTER_LABEL: Record<string, string> = {
  uz: 'Obunadan chiqish',
  ru: 'Отписаться',
  en: 'Unsubscribe',
};

export function renderNewsletterEmail(opts: {
  subject: string;
  body: string;
  unsubscribeUrl: string;
  locale?: 'uz' | 'ru' | 'en';
  siteUrl?: string;
}): string {
  const locale = opts.locale ?? 'uz';
  const siteUrl = opts.siteUrl ?? 'https://tizimla.uz';
  const unsubLabel = FOOTER_LABEL[locale] ?? FOOTER_LABEL.uz;

  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${escapeHtml(opts.subject)}</title>
</head>
<body style="margin:0;padding:0;background:#0F0907;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#0F0907;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="560" style="max-width:560px;background:#1B1712;border:1px solid #3D362E;border-radius:24px;overflow:hidden;">
          <!-- Sarlavha -->
          <tr>
            <td style="padding:32px 36px 0;">
              <a href="${siteUrl}" style="text-decoration:none;color:#ECE5D3;display:inline-flex;align-items:center;gap:10px;">
                <span style="display:inline-block;width:10px;height:10px;background:#A56A3A;border-radius:50%;"></span>
                <span style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:24px;color:#ECE5D3;">Tizimla</span>
              </a>
            </td>
          </tr>

          <!-- Asosiy matn -->
          <tr>
            <td style="padding:24px 36px 8px;">
              <h1 style="margin:0 0 24px;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:32px;line-height:1.2;color:#ECE5D3;font-weight:400;">
                ${escapeHtml(opts.subject)}
              </h1>
              ${bodyToHtml(opts.body)}
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td style="padding:8px 36px 32px;">
              <a href="${siteUrl}/${locale}/journal" style="display:inline-block;background:#A56A3A;color:#0F0907;text-decoration:none;font-weight:600;font-size:14px;padding:12px 24px;border-radius:999px;">
                ${locale === 'ru' ? 'Открыть журнал' : locale === 'en' ? 'Open journal' : 'Jurnalni ochish'} →
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 36px 32px;border-top:1px solid #3D362E;">
              <p style="margin:0;font-size:12px;color:#8D8170;line-height:1.6;">
                <span style="color:#A56A3A;">●</span> Tizimla · ${siteUrl.replace('https://', '')}
                <br/>
                <a href="${escapeHtml(opts.unsubscribeUrl)}" style="color:#8D8170;text-decoration:underline;">${unsubLabel}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
