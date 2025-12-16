import { Prisma } from "@/generated/prisma/client";
import { NextResponse } from "next/server";

export function handlePrismaError(
  error: unknown,
  source: string = "Unknown Route"
) {
  console.error(`❌ ERROR in ${source}:`, error);

  // ----------------------------------------
  // Prisma Known Request Errors
  // ----------------------------------------
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case "P2002":
        return NextResponse.json(
          {
            success: false,
            route: source,
            message: "Duplicate value. This record already exists.",
            data: {},
            field: error.meta?.target,
          },
          { status: 409 }
        );

      case "P2003":
        return NextResponse.json(
          {
            success: false,
            route: source,
            message: "Invalid reference. Related record not found.",
            data: {},
            details: error.meta,
          },
          { status: 400 }
        );

      case "P2025":
        return NextResponse.json(
          {
            success: false,
            route: source,
            message: "Record not found.",
            data: {},
          },
          { status: 404 }
        );

      default:
        return NextResponse.json(
          {
            success: false,
            route: source,
            message: "Database operation failed.",
            data: {},
            code: error.code,
          },
          { status: 500 }
        );
    }
  }

  // ----------------------------------------
  // Prisma Validation Errors
  // ----------------------------------------
  if (error instanceof Prisma.PrismaClientValidationError) {
    return NextResponse.json(
      {
        success: false,
        route: source,
        message: "Validation error. Invalid input data.",
        data: {},
        details: error.message,
      },
      { status: 400 }
    );
  }

  // ----------------------------------------
  // Prisma Initialization Errors
  // ----------------------------------------
  if (error instanceof Prisma.PrismaClientInitializationError) {
    return NextResponse.json(
      {
        success: false,
        route: source,
        message: "Database connection failed.",
        data: {},
      },
      { status: 500 }
    );
  }

  // ----------------------------------------
  // Prisma Rust Panic Errors
  // ----------------------------------------
  if (error instanceof Prisma.PrismaClientRustPanicError) {
    return NextResponse.json(
      {
        success: false,
        route: source,
        message: "Database engine crashed unexpectedly. Restart required.",
        data: {},
      },
      { status: 500 }
    );
  }

  // ----------------------------------------
  // Generic Runtime Errors
  // ----------------------------------------
  if (error instanceof Error) {
    return NextResponse.json(
      {
        success: false,
        route: source,
        message: error.message || "Unexpected server error",
        data: {},
      },
      { status: 500 }
    );
  }

  // ----------------------------------------
  // Fallback
  // ----------------------------------------
  return NextResponse.json(
    {
      success: false,
      route: source,
      message: "Internal Server Error",
      data: {},
    },
    { status: 500 }
  );
}
