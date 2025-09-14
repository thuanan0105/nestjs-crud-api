// src/seeds/user.seed.ts
import { DataSource } from 'typeorm';
import { User } from '../user/entities/user.entity';
import * as bcrypt from 'bcrypt';

export const seedUsers = async (dataSource: DataSource) => {
  const userRepo = dataSource.getRepository(User);

  const users = [
    {
      name: 'Admin',
      email: 'admin@example.com',
      password: await bcrypt.hash('admin123', 10),
    },
    {
      name: 'User 1',
      email: 'user1@example.com',
      password: await bcrypt.hash('user123', 10),
    },
  ];

  for (const u of users) {
    const existing = await userRepo.findOne({ where: { email: u.email } });
    if (!existing) {
      await userRepo.save(userRepo.create(u));
      console.log(`✅ Seeded user: ${u.email}`);
    } else {
      console.log(`⏩ User exists: ${u.email}`);
    }
  }
};
