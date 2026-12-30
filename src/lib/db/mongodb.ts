import { MongoClient, type Db } from 'mongodb';

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
  _mongoClient?: MongoClient;
};

/**
 * Resolve the Mongo connection string.
 * Prefer `MONGO_URI`; fall back to `MONGODB_URI` (Vercel MongoDB Atlas integration).
 */
export function getMongoUri(
  env: Record<string, string | undefined> = process.env,
): string | undefined {
  const uri = env.MONGO_URI?.trim() || env.MONGODB_URI?.trim();
  return uri || undefined;
}

export function isMongoConfigured(
  env: Record<string, string | undefined> = process.env,
): boolean {
  return Boolean(getMongoUri(env));
}

/** Optional override; when unset, uses the database name from the connection URI. */
export function getMongoDbName(): string | undefined {
  const name = process.env.MONGODB_DB?.trim();
  return name || undefined;
}

export async function getMongoClient(): Promise<MongoClient> {
  const uri = getMongoUri();
  if (!uri) {
    throw new Error('MONGO_URI (or MONGODB_URI) is not configured');
  }

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 5000,
    });
    globalForMongo._mongoClient = client;
    globalForMongo._mongoClientPromise = client.connect();
  }

  return globalForMongo._mongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getMongoClient();
  const name = getMongoDbName();
  return name ? client.db(name) : client.db();
}

/** Close and reset the cached client — used by tests. */
export async function resetMongoClientCache(): Promise<void> {
  const client = globalForMongo._mongoClient;
  globalForMongo._mongoClientPromise = undefined;
  globalForMongo._mongoClient = undefined;
  if (client) {
    await client.close().catch(() => undefined);
  }
}
