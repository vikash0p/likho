import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { baseUrl } from '@/src/store/redux-toolkit/api/baseApi';

const userUrl = `${baseUrl}/auth/user`;

export async function generateMetadata(): Promise<Metadata> {
  try {
    const reqHeaders = await headers(); // ✅ FIX HERE

    const res = await fetch(userUrl, {
      headers: reqHeaders,
      cache: 'no-store',
    });

    if (!res.ok) throw new Error('Unauthorized');

    const user = await res.json();

    return {
      title: `${user?.user.name ?? 'User'} | Likho`,
      description: 'Manage your profile and note preferences.',
    };
  } catch {
    return {
      title: 'Profile | Likho',
      description: 'Manage your profile and note preferences.',
    };
  }
}
