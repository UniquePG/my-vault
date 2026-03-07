/* eslint-disable @typescript-eslint/no-explicit-any */
import { getUserFromToken } from "@/lib/auth";
import { sendResponse } from "@/lib/response";
import { ResponseCodes } from "@/utils/Constants";
import { NextRequest, NextResponse } from "next/server";

// Extend NextRequest to include a user property
declare module "next/server" {
  interface NextRequest {
    user?: any;
  }
}

// List of public routes that do not require token verification
const publicRoutes = [
  "/api/auth/login", // Example route that does not need token
  "/api/auth/register",
  "/api/auth/verify-otp",
];

export async function tokenValidationMiddleware(req: NextRequest) {
  try {
    const url = req.url;

    // console.log("Request URL:", url);
    

    // Skip token validation for public routes
    if (publicRoutes.some(route => url.includes(route))) {
      return NextResponse.next(); // Proceed without validating the token
    }

    const token = req.headers.get("authorization")?.split(" ")[1];
    if (!token) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Unauthorized");
    }

    const user = await getUserFromToken(token);

    // console.log("user from token:", user);
    
    if (!user) {
      return sendResponse(401, ResponseCodes.AUTH_FAILED, "Invalid Token");
    }

    // Attach user to request object so it can be used in route handlers
    req.user = user;

    return NextResponse.next(); // Proceed to the next handler (the actual route handler)

  } catch (error) {
    console.error("Error in token validation middleware:", error);
    return sendResponse(500, ResponseCodes.ERROR, "Internal Server Error");
  }
}
