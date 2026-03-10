import { createApplication } from "@specific-dev/framework";
import * as schema from './db/schema/schema.js';
import { registerImageRoutes } from './routes/image.js';

// Create application with schema for full database type support
export const app = await createApplication(schema);

// Export App type for use in route files
export type App = typeof app;

// Enable storage for image uploads
app.withStorage();

// Register routes - add your route modules here
// IMPORTANT: Always use registration functions to avoid circular dependency issues
registerImageRoutes();

await app.run();
app.logger.info('Application running');
