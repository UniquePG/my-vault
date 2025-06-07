import { getUserByIdWithPass, verifyUserToken } from "@/lib/helper";
import { connectDB } from "@/lib/mongoDb";
import { sendResponse } from "@/lib/response";
import VaultItemModel from "@/models/VaultItemModel";
import { ResponseCodes } from "@/utils/Constants";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {   
  try {
    await connectDB();

    const user = await verifyUserToken(request);
    if (!user) {
      return sendResponse(401, ResponseCodes.UNAUTHORIZED, "Not authenticated");
    }

    // Get total vault items count
    const totalVaultItems = await VaultItemModel.countDocuments({ userId: user?._id });

    // Get user creation date
    const userWithPass = await getUserByIdWithPass(user._id);
    if (!userWithPass) {
      return sendResponse(404, ResponseCodes.NOT_FOUND, "User not found");
    }

    // Calculate account age
    const createdAt = new Date(userWithPass.createdAt);
    const now = new Date();
    const timeDiff = now.getTime() - createdAt.getTime();

    let timeUnit: string;
    let timeValue: number;

    const seconds = Math.floor(timeDiff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (years > 0) {
      timeValue = years;
      timeUnit = years === 1 ? "Y" : "Y";
    } else if (months > 0) {
      timeValue = months;
      timeUnit = months === 1 ? "M" : "M";
    } else if (days > 0) {
      timeValue = days;
      timeUnit = days === 1 ? "D" : "D";
    } else if (hours > 0) {
      timeValue = hours;
      timeUnit = hours === 1 ? "H" : "H";
    } else if (minutes > 0) {
      timeValue = minutes;
      timeUnit = minutes === 1 ? "min" : "min";
    } else {
      timeValue = seconds;
      timeUnit = seconds === 1 ? "s" : "s";
    }

    // Get vault items for security score calculation
    const vaultItems = await VaultItemModel.find({ userId: userWithPass?._id });
    
    // Calculate security score based on password strength
    let securityScore = 0;
    if (vaultItems.length > 0) {
      const scoreFactors = vaultItems.map(item => {
        let itemScore = 0;
        // Length factor
        if (item.password.length >= 12) itemScore += 25;
        else if (item.password.length >= 8) itemScore += 15;
        else itemScore += 5;

        // Character variety factor
        const hasUpperCase = /[A-Z]/.test(item.password);
        const hasLowerCase = /[a-z]/.test(item.password);
        const hasNumbers = /\d/.test(item.password);
        const hasSpecialChars = /[!@#$%^&*(),.?":{}|<>]/.test(item.password);

        if (hasUpperCase) itemScore += 15;
        if (hasLowerCase) itemScore += 15;
        if (hasNumbers) itemScore += 15;
        if (hasSpecialChars) itemScore += 15;

        return Math.min(itemScore, 100);
      });

      securityScore = Math.round(
        scoreFactors.reduce((acc, score) => acc + score, 0) / vaultItems.length
      );
    }

    return NextResponse.json({
      totalVaultItems,
      securityScore,
      accountAge: {
        value: timeValue,
        unit: timeUnit
      }
    });

  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
