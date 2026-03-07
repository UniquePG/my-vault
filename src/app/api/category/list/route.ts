import { verifyUserToken } from "@/lib/helper";
import { connectDB } from "@/lib/mongoDb";
import { sendResponse } from "@/lib/response";
import Category from "@/models/CategoryModel";
import { ResponseCodes } from "@/utils/Constants";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const user = await verifyUserToken(req);
    if (!user) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Not authenticated");
    }

    // Fetch all categories for the user
    const categories = await Category.find({
      userId: user._id,
      status: 1, // Only active categories
    }).sort({ createdAt: -1 }); // Sort by newest first

    return sendResponse(200, ResponseCodes.SUCCESS, "Categories fetched successfully", {
      categories: categories.map((cat) => ({
        id: cat._id,
        categoryName: cat.categoryName,
        icon: cat.icon,
        status: cat.status,
        createdAt: cat.createdAt,
        updatedAt: cat.updatedAt,
      })),
    });

  } catch (error) {
    console.error("Error fetching categories:", error);
    return sendResponse(500, ResponseCodes.ERROR, "Failed to fetch categories");
  }
}

