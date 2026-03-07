import { verifyUserToken } from "@/lib/helper";
import { connectDB } from "@/lib/mongoDb";
import { sendResponse } from "@/lib/response";
import Category from "@/models/CategoryModel";
import VaultItem from "@/models/VaultItemModel";
import { ResponseCodes } from "@/utils/Constants";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const user = await verifyUserToken(req);
    // console.log("userrr", user);
    if (!user) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Not authenticated");
    }

    const { 
      title, 
      emailOrUsername, 
      password, // This should be already encrypted on the client side
      url, 
      notes, 
      category 
    } = await req.json();


    const categoryExists = await Category.findOne({
      _id: category,
      userId: user._id
    });
    if (!categoryExists) {
      return sendResponse(400, ResponseCodes.NOT_FOUND, "Category not found");
    }

    // Validate the request
    if (!title || !emailOrUsername || !password || !password.data || !password.iv) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Missing required fields");
    }

    // Create new vault item with encrypted password
    const data = {
      userId: user._id,
      title: title,
      username: emailOrUsername,
      password, // Store the encrypted password object {data, iv}
      url,
      notes,
      category: categoryExists._id,
      isFavourite: false,
    };

    const newItem = new VaultItem(data);
    const savedItem = await newItem.save();

    return sendResponse(201, ResponseCodes.SUCCESS, "Vault Item Added Successfully", {
      id: savedItem._id,
      title: savedItem.title,
      username: savedItem.username,
      url: savedItem.url,
      notes: savedItem.notes,
      category: savedItem.category,
      categoryName: categoryExists.categoryName,
      password: savedItem.password, // Return the encrypted password object
      isFavourite: savedItem.isFavourite,
      createdAt: savedItem.createdAt,
      updatedAt: savedItem.updatedAt
    });

  } catch (error) {
    console.error("Error adding vault item:", error);
    return sendResponse(500, ResponseCodes.ERROR, error instanceof Error ? error.message : "Failed to add vault item");
  }
}
