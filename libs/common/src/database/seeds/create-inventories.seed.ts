import { Inventory } from '@app/common/entities/inventory.entity';
import { DataSource } from 'typeorm';

export default async function seedInventories(dataSource: DataSource) {
    const inventoryRepo = dataSource.getRepository(Inventory);

    const count = await inventoryRepo.count();
    if (count === 0) {
        await inventoryRepo.insert([
            { item: 'Pencil', quantity: 10 },
        ]);
        console.log('✅ Inventories seeded');
    } else {
        console.log('⚠️ Inventories already exist, skipping seeder');
    }
}