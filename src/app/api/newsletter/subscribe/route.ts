import { NextRequest, NextResponse } from 'next/server';

// Newsletter subscription schema (simplified without zod for now)
interface SubscribeRequest {
  email: string;
  name?: string;
  preferences?: string[];
}

// Mock database for newsletter subscriptions
// In a real application, this would be stored in a database
const subscriptions = new Map<string, {
  email: string;
  name?: string;
  preferences?: string[];
  subscribedAt: string;
  id: string;
}>();

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Basic validation
    if (!body.email || typeof body.email !== 'string') {
      return NextResponse.json({
        success: false,
        error: 'Email is required'
      }, { status: 400 });
    }
    
    if (!validateEmail(body.email)) {
      return NextResponse.json({
        success: false,
        error: 'Invalid email address'
      }, { status: 400 });
    }
    
    const { email, name, preferences }: SubscribeRequest = body;
    
    // Check if email is already subscribed
    if (subscriptions.has(email)) {
      return NextResponse.json({
        success: false,
        error: 'Email is already subscribed',
        code: 'ALREADY_SUBSCRIBED'
      }, { status: 409 });
    }
    
    // Create subscription
    const subscription = {
      email,
      name,
      preferences,
      subscribedAt: new Date().toISOString(),
      id: crypto.randomUUID()
    };
    
    // Store subscription
    subscriptions.set(email, subscription);
    
    // In a real application, you would:
    // 1. Store in database
    // 2. Send confirmation email
    // 3. Add to email service (Mailchimp, SendGrid, etc.)
    
    console.log(`New newsletter subscription: ${email}`, subscription);
    
    return NextResponse.json({
      success: true,
      message: 'Successfully subscribed to newsletter',
      data: {
        id: subscription.id,
        email: subscription.email,
        subscribedAt: subscription.subscribedAt
      }
    });
    
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Internal server error',
      message: 'Failed to process subscription'
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    
    if (!email) {
      return NextResponse.json({
        success: false,
        error: 'Email parameter is required'
      }, { status: 400 });
    }
    
    const subscription = subscriptions.get(email);
    
    if (!subscription) {
      return NextResponse.json({
        success: false,
        error: 'Subscription not found'
      }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      data: subscription
    });
    
  } catch (error) {
    console.error('Newsletter lookup error:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Internal server error'
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    
    if (!email) {
      return NextResponse.json({
        success: false,
        error: 'Email parameter is required'
      }, { status: 400 });
    }
    
    const deleted = subscriptions.delete(email);
    
    if (!deleted) {
      return NextResponse.json({
        success: false,
        error: 'Subscription not found'
      }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      message: 'Successfully unsubscribed from newsletter'
    });
    
  } catch (error) {
    console.error('Newsletter unsubscribe error:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Internal server error'
    }, { status: 500 });
  }
}