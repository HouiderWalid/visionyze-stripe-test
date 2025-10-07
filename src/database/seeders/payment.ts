import {prisma} from "../../lib/prisma.ts";
import {faker} from "@faker-js/faker";

export default async function seed() {

    await prisma.payment.deleteMany()
    for (let i = 0; i < 1000; i++) {
        await prisma.payment.create({
            data: {
                amount: 1999,
                currency: "eur",
                status: faker.helpers.arrayElement(["completed", "created", "updated"]),
                stripeSessionId: 'cs_test_' + faker.string.uuid().replace('-', ''),
                customerEmail: faker.internet.email(),
                createdAt: faker.date.future(),
            }
        })
    }
}

seed()
    .then(async () => await prisma.$disconnect())
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect()
    })