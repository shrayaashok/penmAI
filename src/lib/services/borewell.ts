'use server';

import { collection, getDocs, getFirestore, writeBatch, doc } from 'firebase/firestore';
import { app } from '@/lib/firebase';
import { Borewell, mockBorewells } from '@/lib/data';

const db = getFirestore(app);
const borewellsCollection = collection(db, 'borewells');

async function seedBorewells(): Promise<Borewell[]> {
    console.log('No borewells found, seeding database with mock data.');
    const batch = writeBatch(db);
    mockBorewells.forEach((borewell) => {
        const docRef = doc(borewellsCollection, borewell.id);
        batch.set(docRef, borewell);
    });
    await batch.commit();
    return mockBorewells;
}

export async function getBorewells(): Promise<Borewell[]> {
  try {
    const snapshot = await getDocs(borewellsCollection);
    if (snapshot.empty) {
      return await seedBorewells();
    }
    return snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name || 'Unnamed Borewell',
        location: data.location?.toString() || 'Unknown Location',
        status: data.status || 'unknown',
        radius: data.radius || 0,
      } as Borewell;
    });
  } catch (error) {
    console.error('Error fetching borewells:', error);
    // In case of an error, return mock data to ensure app functionality.
    return mockBorewells;
  }
}
