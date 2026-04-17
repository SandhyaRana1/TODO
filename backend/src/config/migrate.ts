// import pool from './database';

// const migrate = async () => {
//   try {
//     // Users table
//     await pool.query(`
//       CREATE TABLE IF NOT EXISTS users (
//         id SERIAL PRIMARY KEY,
//         name VARCHAR(100) NOT NULL,
//         email VARCHAR(100) UNIQUE NOT NULL,
//         password VARCHAR(255) NOT NULL,
//         role VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
//         created_at TIMESTAMP DEFAULT NOW(),
//         updated_at TIMESTAMP DEFAULT NOW()
//       );
//     `);
//     console.log('✅ Users table created');

//     // Groups table
//     await pool.query(`
//       CREATE TABLE IF NOT EXISTS groups (
//         id SERIAL PRIMARY KEY,
//         name VARCHAR(100) NOT NULL,
//         created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
//         created_at TIMESTAMP DEFAULT NOW()
//       );
//     `);
//     console.log('✅ Groups table created');

//     // Group members table
//     await pool.query(`
//       CREATE TABLE IF NOT EXISTS group_members (
//         id SERIAL PRIMARY KEY,
//         group_id INTEGER REFERENCES groups(id) ON DELETE CASCADE,
//         user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
//         UNIQUE(group_id, user_id)
//       );
//     `);
//     console.log('✅ Group members table created');

//     // Tasks table
//     await pool.query(`
//       CREATE TABLE IF NOT EXISTS tasks (
//         id SERIAL PRIMARY KEY,
//         title VARCHAR(255) NOT NULL,
//         description TEXT,
//         status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
//         owner_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
//         group_id INTEGER REFERENCES groups(id) ON DELETE SET NULL,
//         created_at TIMESTAMP DEFAULT NOW(),
//         updated_at TIMESTAMP DEFAULT NOW()
//       );
//     `);
//     await pool.query(`  
//     CREATE TABLE group_invites (
//       id SERIAL PRIMARY KEY,
//       group_id INTEGER REFERENCES groups(id) ON DELETE CASCADE,
//       token VARCHAR(255) UNIQUE NOT NULL,
//       created_by INTEGER REFERENCES users(id),
//       expires_at TIMESTAMP,
//       created_at TIMESTAMP DEFAULT NOW()
//     ); `);
//     console.log('✅ Tasks table created');

//     console.log('✅ All tables created successfully!');
//     process.exit(0);
//   } catch (error) {
//     console.error('❌ Migration failed:', error);
//     process.exit(1);
//   }
// };

// migrate();
import pool from './database';

const migrate = async () => {
  try {
    // Users table (initial create)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Users table created');

    // ✅ THIS IS THE IMPORTANT PART (migration)
    await pool.query(`
      ALTER TABLE users
      ADD COLUMN IF NOT EXISTS full_name VARCHAR(100);
    `);
    console.log('✅ full_name column ensured');

    // Groups table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS groups (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Groups table created');

    // Group members table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS group_members (
        id SERIAL PRIMARY KEY,
        group_id INTEGER REFERENCES groups(id) ON DELETE CASCADE,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        UNIQUE(group_id, user_id)
      );
    `);
    console.log('✅ Group members table created');

    // Tasks table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
        owner_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        group_id INTEGER REFERENCES groups(id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Tasks table created');

    // ⚠️ Fix: add IF NOT EXISTS
    await pool.query(`
      CREATE TABLE IF NOT EXISTS group_invites (
        id SERIAL PRIMARY KEY,
        group_id INTEGER REFERENCES groups(id) ON DELETE CASCADE,
        token VARCHAR(255) UNIQUE NOT NULL,
        created_by INTEGER REFERENCES users(id),
        expires_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✅ Group invites table created');

    console.log('✅ All tables created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
};

migrate();