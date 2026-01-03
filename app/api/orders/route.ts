import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.customer?.name || !body.customer?.phone) {
      return NextResponse.json(
        { error: 'Ime i telefon su obavezni' },
        { status: 400 }
      );
    }

    if (!body.variant) {
      return NextResponse.json(
        { error: 'Variant proizvoda je obavezan' },
        { status: 400 }
      );
    }

    // In a real app, you would:
    // 1. Save to database (Supabase, PostgreSQL, etc.)
    // 2. Send email notification
    // 3. Create order record
    // 4. Integrate with shipping provider
    
    // For now, we'll just log and return success
    console.log('New order received:', {
      customer: body.customer,
      variant: body.variant,
      quantity: body.quantity || 1,
      totalPrice: body.variant?.price ? (body.variant.price * (body.quantity || 1)) : null,
      timestamp: new Date().toISOString(),
    });

    // Mock successful response
    return NextResponse.json(
      { 
        success: true,
        message: 'Porudžbina je primljena',
        orderId: `ORD-${Date.now()}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing order:', error);
    return NextResponse.json(
      { error: 'Došlo je do greške pri obradi porudžbine' },
      { status: 500 }
    );
  }
}

