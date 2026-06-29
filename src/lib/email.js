import { Resend } from 'resend';

let resend = null;

if (process.env.RESEND_API_KEY) {
  resend = new Resend(process.env.RESEND_API_KEY);
  console.log('Resend email client initialized.');
} else {
  console.log('Resend API key not found. Email sending will be logged to console in mock mode.');
}

/**
 * Sends a stylized HTML confirmation email to the helper.
 * @param {Object} params
 * @param {string} params.email - Recipient email
 * @param {string} params.name - Recipient name
 * @param {string} params.helpType - Chosen collaboration type
 */
export async function sendConfirmationEmail({ email, name, helpType }) {
  const subject = '¡Gracias por apoyar a Artistas por Venezuela! 🎨🇻🇪';
  
  const htmlContent = `
    <div style="font-family: 'Outfit', 'Segoe UI', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 30px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #0b0b0f; color: #f8fafc; background-image: radial-gradient(circle at 50% 0%, #1e1b4b 0%, #0b0b0f 100%);">
      <div style="text-align: center; margin-bottom: 30px; border-bottom: 1px solid rgba(255, 255, 255, 0.08); padding-bottom: 25px;">
        <h1 style="color: #f59e0b; margin: 0; font-size: 26px; font-weight: 700; font-family: 'Playfair Display', Georgia, serif; letter-spacing: 0.5px;">Artistas por Venezuela</h1>
        <p style="margin: 6px 0 0 0; color: #94a3b8; font-style: italic; font-size: 14px; font-weight: 300;">El arte como puente de esperanza y reconstrucción</p>
      </div>
      
      <div style="font-size: 16px; line-height: 1.6; color: #e2e8f0; font-weight: 300;">
        <p style="font-size: 18px; font-weight: 400; color: #ffffff; margin-bottom: 20px;">Estimado/a <strong>${name}</strong>,</p>
        
        <p>Recibimos con mucha alegría tu propuesta para colaborar con nuestra iniciativa. Tu generosa decisión de apoyarnos a través de la opción de <strong>"${helpType}"</strong> marca una gran diferencia para las familias que hoy lo necesitan todo.</p>
        
        <div style="background: rgba(245, 158, 11, 0.08); border-left: 4px solid #f59e0b; padding: 20px; margin: 25px 0; border-radius: 8px;">
          <h4 style="margin: 0 0 8px 0; font-weight: 600; color: #f59e0b; font-size: 15px; text-transform: uppercase; letter-spacing: 0.5px;">¿Qué sigue ahora?</h4>
          <p style="margin: 0; font-size: 14px; color: #94a3b8;">Nuestro equipo de coordinación revisará tu mensaje y se pondrá en contacto contigo directamente en un plazo máximo de <strong>48 horas</strong> para detallar los siguientes pasos de tu colaboración.</p>
        </div>
        
        <p>En <strong>Artistas por Venezuela</strong>, canalizamos la creatividad de pintores, escultores y artesanos nacionales para recaudar recursos. El 100% de los fondos netos generados por la venta de productos se destinan a la compra de insumos básicos, alimentos y materiales de reconstrucción.</p>
        
        <p style="margin-top: 30px;">Gracias por creer en el poder del arte y por tender una mano de hermandad. Juntos demostramos que la solidaridad es la obra de arte más hermosa.</p>
      </div>
      
      <div style="margin-top: 45px; border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 25px; font-size: 13px; color: #64748b; text-align: center;">
        <p style="margin: 0; font-weight: 400;">Este es un mensaje automatizado de agradecimiento de <strong>Artistas por Venezuela</strong>.</p>
        <p style="margin: 5px 0 0 0;">Si deseas aportar más información, puedes responder directamente a este correo o escribirnos a <a href="mailto:artistasporvenezuela@example.com" style="color: #f59e0b; text-decoration: none;">contacto@artistasporvenezuela.org</a></p>
      </div>
    </div>
  `;

  if (resend) {
    try {
      const result = await resend.emails.send({
        from: 'Artistas por Venezuela <onboarding@resend.dev>', // Default Resend test sender
        to: email,
        subject: subject,
        html: htmlContent,
      });
      console.log('Email sent successfully via Resend API. ID:', result.data?.id);
      return result;
    } catch (err) {
      console.error('Failed to send email through Resend API:', err);
      throw err;
    }
  } else {
    // Local Testing Output simulation
    console.log('\n=================== SIMULADOR DE CORREO (SIN API KEY) ===================');
    console.log(`Para: ${email}`);
    console.log(`Asunto: ${subject}`);
    console.log(`Cuerpo del Correo (HTML):\n`);
    console.log(htmlContent.replace(/<[^>]*>/g, '').trim()); // Strip HTML tags for clean console view
    console.log('=========================================================================\n');
    return { id: 'mock-id-12345', status: 'mock_sent' };
  }
}
