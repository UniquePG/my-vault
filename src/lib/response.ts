/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';

const sendResponse = (status: number, message: string, data?: any) => {
  return NextResponse.json({ message, data }, { status });
};

export { sendResponse };
