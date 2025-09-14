// src/config/data-source.ts
import { DataSource } from 'typeorm';

const isDocker = process.env.NODE_ENV === 'docker';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: isDocker ? 'db' : 'localhost', // tùy môi trường
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'nestjsdb',
  entities: ['src/user/entities/*.entity.ts'],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
});
