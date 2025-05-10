/* eslint-disable @typescript-eslint/no-explicit-any */
import { connectDB } from '@/lib/mongoDb';
import VaultItem from '@/models/VaultItemModel';
import { getUserFromToken } from '@/lib/auth';
import { sendResponse } from '@/lib/response';
import { NextRequest } from 'next/server';

// Define type for dynamic key objects
type AnyObject = {
  [key: string]: any;
};

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const token = req.headers.get('authorization')?.split(' ')[1];
    if (!token) {
      return sendResponse(401, 'Unauthorized');
    }

    const user = await getUserFromToken(token);
    if (!user) {
      return sendResponse(401, 'Invalid Token');
    }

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

    // Apply search if search keyword provided
    if (search) {
      query['title'] = { $regex: search, $options: 'i' }; // case-insensitive search on name
    }

    // Create sorting object
    const sortOptions: AnyObject = {};
    sortOptions[sort_field] = sort_type === 'asc' ? 1 : -1;

    const skip = (page - 1) * limit;

    const vaultItems = await VaultItem.find(query)
      .select('-password')
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    const totalCount = await VaultItem.countDocuments(query);

    return sendResponse(200, 'Vault Items Fetched Successfully', {
      items: vaultItems,
      totalCount,
      page,
      limit,
      totalPages: Math.ceil(totalCount / limit),
    });

  } catch (error) {
    console.error('Error fetching vault items:', error);
    return sendResponse(500, 'Internal Server Error');
  }
}
