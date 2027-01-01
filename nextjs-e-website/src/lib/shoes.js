import { get, getDatabase, ref } from 'firebase/database';
import firebase_app from '@/components/config';

export async function fetchShoes() {
  try {
    const snapshot = await get(ref(getDatabase(firebase_app), 'shoes'));
    return Object.entries(snapshot.val() || {});
  } catch (error) {
    console.error(error);
    return [];
  }
}
