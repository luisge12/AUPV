import { saveHelper, getHelpers } from '@/lib/db';
import { sendConfirmationEmail } from '@/lib/email';
import { NextResponse } from 'next/server';

/**
 * Endpoint to save helper information and send confirmation email.
 * POST /api/helpers
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, helpType, message } = body;

    // Simple validation
    if (!name || !email || !helpType) {
      return NextResponse.json(
        { error: 'Nombre, Correo y Tipo de Ayuda son campos obligatorios.' },
        { status: 400 }
      );
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Por favor, proporciona una dirección de correo electrónico válida.' },
        { status: 400 }
      );
    }

    // 1. Save data in the database (Supabase or Local JSON fallback)
    const savedRecord = await saveHelper({
      name,
      email,
      phone,
      helpType,
      message
    });

    // 2. Trigger automatic confirmation email
    await sendConfirmationEmail({
      email,
      name,
      helpType
    });

    return NextResponse.json(
      {
        success: true,
        message: '¡Registro exitoso y correo enviado!',
        data: savedRecord
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('API Route Error:', error);
    return NextResponse.json(
      { error: 'Ocurrió un error inesperado en el servidor. Por favor, inténtalo de nuevo.' },
      { status: 500 }
    );
  }
}

/**
 * Optional endpoint to list helpers (for review or admin dashboard).
 * GET /api/helpers
 */
export async function GET() {
  try {
    const helpers = await getHelpers();
    return NextResponse.json(
      { success: true, count: helpers.length, data: helpers },
      { status: 200 }
    );
  } catch (error) {
    console.error('API Route GET Error:', error);
    return NextResponse.json(
      { error: 'No se pudieron recuperar los datos de los colaboradores.' },
      { status: 500 }
    );
  }
}
