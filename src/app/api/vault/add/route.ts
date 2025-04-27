import { connectDB } from "@/lib/mongoDb";
import VaultItem from "@/models/VaultItemModel";
import { getUserFromToken } from "@/lib/auth";
import { sendResponse } from "@/lib/response";
import { NextRequest } from "next/server";
import { encrypt } from "@/lib/encryption";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const token = req.headers.get("authorization")?.split(" ")[1];
    if (!token) {
      return sendResponse(401, "Unauthorized");
    }
console.log("headerssss", req.headers);

    console.log("tokennn", token);
    

    const user = await getUserFromToken(token);
    if (!user) {
      return sendResponse(401, "Invalid Token");
    }

    const { name, emailOrUsername, password, description='' } = await req.json();

    if (!name || !emailOrUsername || !password) {
      return sendResponse(
        400,
        "Name, Email/Username, and Password are required"
      );
    }

    // Encrypt password
    let encryptedPassword = password;
    if (password) {
      encryptedPassword = await encrypt(password);
    }

    const newItem = new VaultItem({
      userId: user._id,
      title: name,
      username: emailOrUsername,
      password: encryptedPassword, // encrypted password
      description,
    });

    await newItem.save();
    return sendResponse(201, "Vault Item Added Successfully", newItem);
  } catch (error) {
    console.error("Error adding vault item:", error);
    return sendResponse(500, "Internal Server Error");
  }
}
