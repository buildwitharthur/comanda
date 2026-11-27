import { inArray } from 'drizzle-orm';
import { BcryptHashAdapter } from '../../adapters/hash/bcrypt-hash-adapter.js';
import { env } from '../../config/env/index.js';
import { db } from './client.js';
import { categoriesTable } from './schemas/categories-table.js';
import { productsTable } from './schemas/products-table.js';
import { tablesTable } from './schemas/tables-table.js';
import { usersTable } from './schemas/users-table.js';

const categories = ['bebidas', 'pratos', 'sobremesas'];

const products = [
  {
    name: 'suco de laranja',
    description: 'Suco natural, 500 ml.',
    priceInCents: 900,
    category: 'bebidas',
  },
  { name: 'refrigerante lata', description: null, priceInCents: 600, category: 'bebidas' },
  { name: 'água mineral', description: 'Sem gás, 500 ml.', priceInCents: 400, category: 'bebidas' },
  {
    name: 'filé com fritas',
    description: 'Filé grelhado com batata frita.',
    priceInCents: 5900,
    category: 'pratos',
  },
  { name: 'risoto de cogumelos', description: null, priceInCents: 4800, category: 'pratos' },
  {
    name: 'parmegiana de frango',
    description: 'Acompanha arroz e fritas.',
    priceInCents: 4500,
    category: 'pratos',
  },
  { name: 'pudim', description: null, priceInCents: 1400, category: 'sobremesas' },
  {
    name: 'petit gâteau',
    description: 'Com sorvete de creme.',
    priceInCents: 2200,
    category: 'sobremesas',
  },
];

const tableNumbers = Array.from({ length: 10 }, (_, index) => index + 1);

// Idempotente: tudo usa onConflictDoNothing nos campos únicos, então rodar de novo não duplica
// nem sobrescreve o que já foi editado pelo painel.
async function seed() {
  const { SEED_ADMIN_USERNAME, SEED_ADMIN_PASSWORD, SEED_DEMO_PASSWORD } = env;

  if (!SEED_ADMIN_PASSWORD || !SEED_DEMO_PASSWORD) {
    throw new Error('Defina SEED_ADMIN_PASSWORD e SEED_DEMO_PASSWORD para rodar o seed.');
  }

  const hash = new BcryptHashAdapter();
  const demoPasswordHash = await hash.hash(SEED_DEMO_PASSWORD);

  await db
    .insert(usersTable)
    .values([
      {
        name: 'Administrador',
        username: SEED_ADMIN_USERNAME,
        passwordHash: await hash.hash(SEED_ADMIN_PASSWORD),
        role: 'ADMIN',
      },
      { name: 'Garçom Demo', username: 'waiter', passwordHash: demoPasswordHash, role: 'WAITER' },
      {
        name: 'Cozinha Demo',
        username: 'kitchen',
        passwordHash: demoPasswordHash,
        role: 'KITCHEN',
      },
    ])
    .onConflictDoNothing({ target: usersTable.username });

  await db
    .insert(categoriesTable)
    .values(categories.map((name) => ({ name })))
    .onConflictDoNothing({ target: categoriesTable.name });

  const savedCategories = await db
    .select({ id: categoriesTable.id, name: categoriesTable.name })
    .from(categoriesTable)
    .where(inArray(categoriesTable.name, categories));

  const categoryIdByName = new Map(savedCategories.map((category) => [category.name, category.id]));

  await db
    .insert(productsTable)
    .values(
      products.map(({ category, ...product }) => {
        const categoryId = categoryIdByName.get(category);

        if (!categoryId) {
          throw new Error(
            `Categoria "${category}" não encontrada para o produto "${product.name}".`,
          );
        }

        return { ...product, categoryId };
      }),
    )
    .onConflictDoNothing({ target: productsTable.name });

  await db
    .insert(tablesTable)
    .values(tableNumbers.map((number) => ({ number })))
    .onConflictDoNothing({ target: tablesTable.number });
}

try {
  await seed();
  console.log('Seed aplicado.');
} finally {
  await db.$client.end();
}
