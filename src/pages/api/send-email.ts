import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const runtimeEnv = (locals as { runtime?: { env?: Record<string, string> } }).runtime?.env;
    const apiKey = runtimeEnv?.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY;

    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'Missing RESEND_API_KEY' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const resend = new Resend(apiKey);
    const data = await request.json();

    const utmLines = [
      data.page_url ? `<p><strong>Page:</strong> ${data.page_url}</p>` : '',
      data.utm_source ? `<p><strong>UTM Source:</strong> ${data.utm_source}</p>` : '',
      data.utm_medium ? `<p><strong>UTM Medium:</strong> ${data.utm_medium}</p>` : '',
      data.utm_campaign ? `<p><strong>UTM Campaign:</strong> ${data.utm_campaign}</p>` : '',
      data.utm_term ? `<p><strong>UTM Term:</strong> ${data.utm_term}</p>` : '',
    ].filter(Boolean).join('');

    await resend.emails.send({
      from: 'Smarty Dubs Web <notifications@smartydubs.co.uk>',
      to: 'martin@smartydubs.co.uk',
      ...(data.email ? { replyTo: data.email } : {}),
      subject: `Callback Request: ${data.service} — ${data.name} (${data.location})`,
      html: `
        <h2>New Doorstep Callback Request</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Phone:</strong> <a href="tel:${data.phone}">${data.phone}</a></p>
        ${data.email ? `<p><strong>Email:</strong> ${data.email}</p>` : ''}
        <p><strong>Location / Postcode:</strong> ${data.location}</p>
        <p><strong>Camper Model:</strong> ${data.vehicle}</p>
        <p><strong>Requested Service:</strong> ${data.service}</p>
        <p><strong>Details / Notes:</strong> ${data.details || 'None provided'}</p>
        ${utmLines ? `<hr /><h3>Lead Attribution</h3>${utmLines}` : ''}
      `,
    });

    return new Response(JSON.stringify({ message: 'Email sent successfully' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
