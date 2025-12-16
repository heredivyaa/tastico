import { NextResponse } from "next/server";

export function handlePrismaError(error: any, source: string = "Unknown Route") {
  console.error(`ERROR in ${source}:`, error);

  // ------------------------------
  // Prisma Known Request Errors
  // ------------------------------
  if (error.code) {
    switch (error.code) {
      case "P2002":
        return NextResponse.json(
          {
            success: false,
            route: source,
            message: "A unique field already exists.",
            field: error.meta?.target,
          },
          { status: 400 }
        );

      case "P2003":
        return NextResponse.json(
          {
            success: false,
            route: source,
            message: "Invalid relation. Related record does not exist.",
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
            details: error.meta,
          },
          { status: 404 }
        );

      default:
        return NextResponse.json(
          {
            success: false,
            route: source,
            message: "Database error occurred.",
            code: error.code,
            details: error.meta,
          },
          { status: 500 }
        );
    }
  }

  // ------------------------------
  // Validation Errors
  // ------------------------------
  if (error.name === "PrismaClientValidationError") {
    return NextResponse.json(
      {
        success: false,
        route: source,
        message: "Validation Error: Invalid data provided.",
        details: error.message,
      },
      { status: 400 }
    );
  }

  // ------------------------------
  // Initialization Errors
  // ------------------------------
  if (error.name === "PrismaClientInitializationError") {
    return NextResponse.json(
      {
        success: false,
        route: source,
        message: "Database initialization failed.",
        details: error.message,
      },
      { status: 500 }
    );
  }

  // ------------------------------
  // Rust Panic Errors
  // ------------------------------
  if (error.name === "PrismaClientRustPanicError") {
    return NextResponse.json(
      {
        success: false,
        route: source,
        message: "Database engine crashed unexpectedly (Rust panic). Restart server.",
        details: error.message,
      },
      { status: 500 }
    );
  }

  // ------------------------------
  // Unknown Errors
  // ------------------------------
  return NextResponse.json(
    {
      success: false,
      route: source,
      message: "Internal Server Error",
      details: error.message || "Unknown error occurred",
    },
    { status: 500 }
  );
}
