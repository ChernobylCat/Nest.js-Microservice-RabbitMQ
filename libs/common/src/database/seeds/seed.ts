import { NestFactory } from '@nestjs/core';
import { Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
import { OrderServiceModule } from 'apps/order-service/src/order.module';
import { User } from '@app/common/entities/user.entity';
import { Inventory } from '@app/common/entities/inventory.entity';

async function runSeed() {
    const app = await NestFactory.createApplicationContext(OrderServiceModule);

    const userRepo = app.get<Repository<User>>(getRepositoryToken(User));
    const inventoryRepo = app.get<Repository<Inventory>>(getRepositoryToken(Inventory));

    if (await userRepo.count() === 0) {
        await userRepo.insert([
            { username: 'John' },
        ]);
        console.log('✅ Seeded default users');
    }

    if (await inventoryRepo.count() === 0) {
        await inventoryRepo.insert([
            { item: 'Pencil', quantity: 10 },
        ]);
        console.log('✅ Seeded default inventories');
    }

    await app.close();
}

runSeed().then(() => process.exit(0));