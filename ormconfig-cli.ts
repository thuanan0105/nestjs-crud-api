import { DataSource } from 'typeorm';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost', // chạy từ máy local thì kết nối localhost
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'nestjsdb',
  entities: ['src/user/entities/*.entity.ts'],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
});
