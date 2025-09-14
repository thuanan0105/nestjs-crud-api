// src/seeds/index.ts
import { DataSource } from 'typeorm';
import { seedUsers } from './user.seed';
import { User } from '../user/entities/user.entity';

const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'db',
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'nestjsdb',
  entities: [User],
  synchronize: true, // Note: set to false in production
});

AppDataSource.initialize()
  .then(async () => {
    console.log('📦 Database connected. Starting seed...');
    await seedUsers(AppDataSource);
    console.log('🌱 Seeding completed!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Error seeding:', error);
    process.exit(1);
  });
