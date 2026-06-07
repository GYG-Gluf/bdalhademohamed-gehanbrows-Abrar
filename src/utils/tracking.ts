export function trackWhatsAppClick(sourceName: string) {
  const eventId = typeof crypto !== 'undefined' && crypto.randomUUID 
    ? crypto.randomUUID() 
    : Math.random().toString(36).substring(2, 15);

  fetch("https://festive-leopard.pikapod.net/webhook/1be29f5e-3ec9-4162-ac3a-6be91006f993", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      event: "whatsapp_click",
      source: sourceName,
      event_id: eventId,
      timestamp: new Date().toISOString()
    }),
  }).catch(err => console.log(err));
}