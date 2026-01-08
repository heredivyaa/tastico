import { NextResponse } from "next/server";

interface SendResponseParams {
  success: boolean;
  message: string;
  data?: any;
  status?: number;
  route?: string;
  meta?: any;
}

export function sendResponse({
  success,
  message,
  data = {},
  status = success ? 200 : 400,
  route,
  meta,
}: SendResponseParams) {
  return NextResponse.json(
    {
      success,
      route,
      message,
      data,
      meta,
    },
    { status }
  );
}
