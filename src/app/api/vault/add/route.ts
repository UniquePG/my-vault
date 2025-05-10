import { getUserFromToken } from "@/lib/auth";
import { encryptPassword } from "@/lib/encryption";
import { connectDB } from "@/lib/mongoDb";
import { sendResponse } from "@/lib/response";
import User from "@/models/UserModel";
import VaultItem from "@/models/VaultItemModel";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const token = req.headers.get("authorization")?.split(" ")[1];
    if (!token) {
      return sendResponse(401, "Unauthorized");
    }

    const user = await getUserFromToken(token);
    if (!user) {
      return sendResponse(401, "Invalid Token");
    }

    const { name, emailOrUsername, password, url, notes, category } = await req.json();

    if (!name || !emailOrUsername || !password || !category) {
      return sendResponse(400, "Name, Email/Username, Password, and Category are required");
    }

    const userDetails = await User.findById(user._id);
    if (!userDetails) {
      return sendResponse(404, "User not found");
    }

    // Encrypt password using user's master password as key
    const encryptedPassword = await encryptPassword(password, userDetails.password);

    const newItem = new VaultItem({
      userId: user._id,
      title: name,
      username: emailOrUsername,
      password: encryptedPassword,
      url,
      notes,
      category,
      isFavourite: false,
    });

    const savedItem = await newItem.save();

    return sendResponse(201, "Vault Item Added Successfully", {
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
    return sendResponse(500, "Internal Server Error");
  }
}
