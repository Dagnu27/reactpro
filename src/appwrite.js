import { Client, Databases, ID, Query } from 'appwrite'

const PROJECT_ID = import.meta.env.APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.APPWRITE_DATABASE_ID;
const COLLECTION_ID = import.meta.env.APPWRITE_COLLECTION_ID;

const client = new Client()
  .setEndpoint('https://fra.cloud.appwrite.io/v1')
  .setProject(PROJECT_ID)

const database = new Databases(client);

export const updateSearchCount = async (searchTerm, movie) => {
  const normalizedSearchTerm = searchTerm.trim().toLowerCase();

  // 1. Use Appwrite SDK to check if the search term exists in the database
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal('searchTerm', normalizedSearchTerm),
    ])

    // 2. If it does, update the count
    if (result.documents.length > 0) {
      const doc = result.documents[0];

      await database.updateDocument(DATABASE_ID, COLLECTION_ID, doc.$id, {
        count: doc.count + 1,
      })
      // 3. If it doesn't, create a new document with the search term and count as 1
    } else {
      await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        searchTerm: normalizedSearchTerm,
        count: 1,
        movie_id: movie.id,
        poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      })
    }
  } catch (error) {
    console.error(error);
  }
}

export const getTrendingMovies = async () => {
  try {
    if (!PROJECT_ID || !DATABASE_ID || !COLLECTION_ID) {
      return [];
    }

    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.limit(100),
    ])

    return result.documents
      .sort((a, b) => (b.count || 0) - (a.count || 0))
      .slice(0, 5);
  } catch (error) {
    console.error(error);
    return [];
  }
}