import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.email || !body.password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  return NextResponse.json({
    user: {
      id: 'user_1',
      email: body.email,
      verified: true,
    },
  });
}
