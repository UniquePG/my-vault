import { encryptPassword } from "@/lib/encryption";
import { connectDB } from "@/lib/mongoDb";
import { sendResponse } from "@/lib/response";
import User from "@/models/UserModel";
import VaultItem from "@/models/VaultItemModel";
import { NextRequest } from "next/server";
import { ResponseCodes } from "@/utils/Constants";
import { verifyUserToken } from "@/lib/helper";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const user = await verifyUserToken(req);
    

    const { name, emailOrUsername, password, url, notes, category } = await req.json();

    if (!name || !emailOrUsername || !password ) {
      return sendResponse(400, ResponseCodes.VALIDATION_ERROR, "Name, Email/Username, Password, and Category are required");
    }

    const userDetails = await User.findById(user._id);
    if (!userDetails) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, "User not found");
    }

    const encryptedPassword = await encryptPassword(password, userDetails.password);

    const data = {
      userId: user._id,
      title: name,
      username: emailOrUsername,
      password: encryptedPassword,
      url,
      notes,
      category,
      isFavourite: false,
    }
    

    const newItem = new VaultItem(data);

    const savedItem = await newItem.save();

    return sendResponse(201, ResponseCodes.SUCCESS, "Vault Item Added Successfully", {
      id: savedItem._id,
      title: savedItem.title,
      username: savedItem.username,
      url: savedItem.url,
      notes: savedItem.notes,
      category: savedItem.category,
      createdAt: savedItem.createdAt,
      updatedAt: savedItem.updatedAt,
      isFavourite: savedItem.isFavourite,
    });
  } catch (error) {
    console.error("Error adding vault item:", error);
    return sendResponse(500, ResponseCodes.ERROR, "Internal Server Error");
  }
}
