"use server";

import axiosClient from "@/lib/axios";
import { revalidateTag } from "next/cache";

export async function toggleFavourite(id: string, isFavourite: boolean) {
  try {
    const response = await axiosClient.put('/vault/edit/', {
      id,
      isFavourite: !isFavourite
    });

    // Revalidate the vault items cache
    revalidateTag('vaultItems', 'max');

    return response.data;
  } catch (error) {
    console.error('Error toggling favourite:', error);
    throw error;
  }
}
