/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';

const sendResponse = (status: number, code = 0, message: string, data?: any) => {
  return NextResponse.json({ message, data, code }, { status });
};

export { sendResponse };
