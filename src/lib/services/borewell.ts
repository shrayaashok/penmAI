'use server';

import { collection, getDocs, getFirestore } from 'firebase/firestore';
import { app } from '@/lib/firebase';
import { Borewell } from '@/lib/data';

const db = getFirestore(app);
const borewellsCollection = collection(db, 'borewells');

export async function getBorewells(): Promise<Borewell[]> {
  try {
    const snapshot = await getDocs(borewellsCollection);
    if (snapshot.empty) {
      console.log('No borewells found, returning mock data.');
      return [];
    }
    return snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name || 'Unnamed Borewell',
        location: data.location.toString() || 'Unknown Location',
        status: data.status || 'unknown',
        radius: data.safeRadiusKm || 0,
      } as Borewell;
    });
  } catch (error) {
    console.error('Error fetching borewells:', error);
    return [];
  }
}
