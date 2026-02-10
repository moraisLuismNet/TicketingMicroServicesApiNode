const { Client } = require('pg');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

dotenv.config();

const microservices = [
  { name: 'AuditLogsMicroService', db: 'auditlogs-db' },
  { name: 'NotificationsMicroService', db: 'notifications-db' },
  { name: 'TicketsMicroService', db: 'tickets-db' },
  { name: 'UsersMicroService', db: 'users-db' },
];

async function createDatabases() {
  // Use postgres default DB for connection
  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USERNAME || 'postgres',
    password: 'root', // Using the confirmed password
    database: 'postgres',
  });

  try {
    await client.connect();
    console.log('Connected to PostgreSQL server.');

    for (const service of microservices) {
      try {
        // Check if DB exists
        const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${service.db}'`);
        if (res.rowCount === 0) {
          console.log(`Creating database ${service.db}...`);
          // Note: CREATE DATABASE cannot be executed in a transaction block (not an issue here)
          // and parameters cannot be used for identifiers like DB names.
          await client.query(`CREATE DATABASE "${service.db}"`);
          console.log(`✅ Database ${service.db} created.`);
        } else {
          console.log(`ℹ️ Database ${service.db} already exists.`);
        }
      } catch (err) {
        console.error(`❌ Error creating database ${service.db}:`, err.message);
      }
    }
  } catch (err) {
    console.error('❌ Could not connect to PostgreSQL:', err.message);
  } finally {
    await client.end();
  }
}

createDatabases();
