import { NextRequest, NextResponse } from 'next/server';
import { contentService } from '@/lib/content-service';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const forceRefresh = searchParams.get('refresh') === 'true';
    
    const validationReport = await contentService.processAllContent(forceRefresh);
    
    return NextResponse.json({
      success: true,
      data: validationReport,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Content validation error:', error);
    
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { forceRefresh } = body;
    
    const validationReport = await contentService.processAllContent(forceRefresh);
    
    return NextResponse.json({
      success: true,
      data: validationReport,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Content validation error:', error);
    
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}