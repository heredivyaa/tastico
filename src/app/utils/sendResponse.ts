import { NextResponse } from "next/server";

interface SendResponseParams {
  success: boolean;
  message: string;
  data?: any;
  status?: number;
  route?: string;
  meta?: any;
  redirect?:string
}

export function sendResponse({
  success,
  message,
  data = {},
  status = success ? 200 : 400,
  route,
  meta,
  redirect,
}: SendResponseParams) {
  return NextResponse.json(
    {
      success,
      route,
      message,
      data,
      meta,
      redirect,
    },
    { status }
  );
}
