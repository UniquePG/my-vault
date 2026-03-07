import { verifyUserToken } from "@/lib/helper";
import { connectDB } from "@/lib/mongoDb";
import { sendResponse } from "@/lib/response";
import Category from "@/models/CategoryModel";
import { ResponseCodes } from "@/utils/Constants";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const user = await verifyUserToken(req);
    // console.log("userr", user);
    if (!user) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Not authenticated");
    }

    const { categoryName, icon } = await req.json();

    // Validate the request
    if (!categoryName || categoryName.trim() === "") {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Category name is required");
    }

    // Check if category already exists for this user
    const existingCategory = await Category.findOne({
      userId: user._id,
      categoryName: categoryName.trim(),
    });

    if (existingCategory) {
      return sendResponse(400, ResponseCodes.ALREADY_EXISTS, "Category with this name already exists");
    }

    // Create new category
    const data = {
      userId: user._id,
      categoryName: categoryName.trim(),
      icon: icon?.trim() || undefined,
      status: 1,
    };

    const newCategory = new Category(data);
    const savedCategory = await newCategory.save();

    return sendResponse(201, ResponseCodes.SUCCESS, "Category created successfully", {
      id: savedCategory._id,
      categoryName: savedCategory.categoryName,
      icon: savedCategory.icon,
      status: savedCategory.status,
      createdAt: savedCategory.createdAt,
      updatedAt: savedCategory.updatedAt,
    });

  } catch (error) {
    console.error("Error creating category:", error);
    
    // Handle duplicate key error (from unique index)
    if (error instanceof Error && error.message.includes('duplicate key error')) {
      return sendResponse(400, ResponseCodes.ALREADY_EXISTS, "Category with this name already exists");
    }
    
    return sendResponse(500, ResponseCodes.ERROR, "Failed to create category");
  }
}

