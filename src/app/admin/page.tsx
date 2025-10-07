/**
 * TODO:
 * - Lister les paiements (50 derniers) triés par date desc.
 * - Afficher le total des montants (en centimes) en tête
 * - Colonnes: date, montant, devise, statut, session, email
 */
import {prisma} from "@lib/prisma";
import Pagination from "../components/pagination.tsx";

export default async function AdminPage({searchParams}: any) {

    const query = await searchParams
    const currentPage = Number(query?.page) > 0 ? Number(query.page) : 1;
    const pageSize = 50;

    const [payments, aggregations] = await Promise.all([
        prisma.payment.findMany({
            orderBy: {createdAt: "desc"},
            skip: (currentPage - 1) * pageSize,
            take: pageSize,
        }),
        prisma.payment.aggregate({
            _sum:{
                amount: true
            },
            _count: true
        })
    ]);

    const totalAmountsNumber = (aggregations._sum.amount ?? 0)/100
    const totalPayments = aggregations._count

    return (
        <main className="space-y-4">
            <div className="card">
                <h2 className="text-lg font-semibold mb-2">Dashboard /admin</h2>
                <p className="opacity-70 text-sm">
                    À implémenter par le candidat (requête DB + rendu du tableau).
                </p>
                <p className="text-xl mt-4">Le Total des montants est: {totalAmountsNumber} EUR</p>
                <Pagination currentPage={currentPage} totalPayments={totalPayments}/>
                <div className="relative overflow-x-auto mt-8">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead
                            className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Date
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Montant
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Devise
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Statut
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Session
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Email
                            </th>
                        </tr>
                        </thead>
                        <tbody>
                        {payments.map((payment, index) => <tr key={index}
                                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {payment.createdAt.toDateString()}
                                </td>
                                <td className="px-6 py-4">
                                    {payment.amount}
                                </td>
                                <td className="px-6 py-4">
                                    {payment.currency}
                                </td>
                                <td className="px-6 py-4">
                                    {payment.status}
                                </td>
                                <td className="px-6 py-4">
                                    {payment.stripeSessionId}
                                </td>
                                <td className="px-6 py-4">
                                    {payment.customerEmail}
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
                <Pagination currentPage={currentPage} totalPayments={totalPayments}/>
            </div>
        </main>
    );
}
