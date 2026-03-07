/* eslint-disable @typescript-eslint/no-explicit-any */
import { connectDB } from '@/lib/mongoDb';
import VaultItem from '@/models/VaultItemModel';
import { sendResponse } from '@/lib/response';
import { NextRequest } from 'next/server';
import { ResponseCodes } from '@/utils/Constants';
import { verifyUserToken } from '@/lib/helper';

// Define type for dynamic key objects
type AnyObject = {
  [key: string]: any;
};

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const user = await verifyUserToken(req);

    const body = await req.json();

    const {
      search = '',
      sort_field = 'createdAt',
      sort_type = 'desc',
      page = 1,
      limit = 10,
    } = body;

    const query: AnyObject = {
      userId: user._id,
    };

    if (search) {
      query['title'] = { $regex: search, $options: 'i' }; // case-insensitive search on name
    }

    const sortOptions: AnyObject = {};
    sortOptions[sort_field] = sort_type === 'asc' ? 1 : -1;

    const skip = (page - 1) * limit;

    // here also get the category name from the category table
    const vaultItems = await VaultItem.find(query)
      .populate('category')
      // .select('-password')
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    const totalCount = await VaultItem.countDocuments(query);
    const items = vaultItems.map((item) => ({
      _id: item._id,
      title: item.title,
      username: item.username,
      password: item.password,
      url: item.url,
      notes: item.notes,
      category: item.category._id,
      isFavourite: item.isFavourite,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      categoryName: item.category.categoryName,
    }));
    return sendResponse(200, ResponseCodes.SUCCESS, 'Vault Items Fetched Successfully', {
      items: items,
      totalCount,
      page,
      limit,
      totalPages: Math.ceil(totalCount / limit),
    });
  } catch (error) {
    console.error('Error fetching vault items:', error);
    return sendResponse(500, ResponseCodes.ERROR, 'Internal Server Error');
  }
}
