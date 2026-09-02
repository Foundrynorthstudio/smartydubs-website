import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const data = JSON.parse(event.body);

    await resend.emails.send({
      from: 'Smarty Dubs Web <notifications@smartydubs.co.uk>',
      to: 'martin@smartydubs.co.uk',
      replyTo: data.email,
      subject: `New Doorstep Booking: ${data.name} (${data.location})`,
      html: `
        <h2>New Doorstep Booking Request</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Location/Postcode:</strong> ${data.location}</p>
        <p><strong>Camper Model:</strong> ${data.vehicle}</p>
        <p><strong>Requested Service:</strong> ${data.service}</p>
        <p><strong>Details & Dates:</strong> ${data.details}</p>
      `,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Email sent successfully' }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
}