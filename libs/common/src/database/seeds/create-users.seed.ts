import { User } from '@app/common/entities/user.entity';
import { DataSource } from 'typeorm';

export default async function seedUsers(dataSource: DataSource) {
    const userRepo = dataSource.getRepository(User);

    const count = await userRepo.count();
    if (count === 0) {
        await userRepo.insert([
            { username: 'John' },
        ]);
        console.log('✅ Users seeded');
    } else {
        console.log('⚠️ Users already exist, skipping seeder');
    }
}