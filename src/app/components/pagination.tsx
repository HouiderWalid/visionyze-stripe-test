import Link from "next/link";
import clsx from "clsx";
import PaginationButton from "./PaginationButton.tsx";

type Props = {
    currentPage: number;
    totalPayments: number
}

export default function Pagination({currentPage, totalPayments}: Props) {

    const pageSize = 50;
    const totalPages = Math.ceil(totalPayments / pageSize);
    const paymentNumberFrom = (currentPage - 1) * pageSize + 1;
    const paymentNumberTo = currentPage * pageSize;
    const isPreviousEnabled = currentPage > 1
    const isNextEnabled = currentPage < totalPages

    return <nav className="flex items-center flex-column flex-wrap md:flex-row justify-between pt-4"
                aria-label="Table navigation">
        <span
            className="text-sm font-normal text-gray-500 dark:text-gray-400 mb-4 md:mb-0 block w-full md:inline md:w-auto">Showing <span
            className="font-semibold text-gray-900 dark:text-white">{paymentNumberFrom}-{paymentNumberTo}</span> of <span
            className="font-semibold text-gray-900 dark:text-white">{totalPayments}</span>
        </span>
        <ul className="inline-flex -space-x-px rtl:space-x-reverse text-sm h-8">
            <PaginationButton href={{pathname: '/admin', query: {page: currentPage - 1}}} disabled={!isPreviousEnabled}
                              className={clsx(isPreviousEnabled ? "pagination_enabled_btn_pointer" : "pagination_disabled_btn", "pagination_previous_btn")}>
                Previous
            </PaginationButton>
            <PaginationButton href="/admin?page=1" disabled={currentPage === 1}
                              className={clsx(currentPage !== 1 ? "pagination_enabled_btn_pointer" : "pagination_disabled_btn", "pagination_btn")}>
                1
            </PaginationButton>
            {
                currentPage > 5 && <li className="pagination_dots">
                    ...
                </li>
            }
            {
                Array.from({length: 6}, (_, i) => i - 3 + currentPage)
                    .filter(x => x > 1 && x < totalPages)
                    .map((page, index) =>
                        <PaginationButton key={index} href={{pathname: '/admin', query: {page}}}
                                          disabled={currentPage === page}
                                          className={clsx(currentPage !== page ? "pagination_enabled_btn_pointer" : "pagination_disabled_btn", "pagination_btn")}>
                            {page}
                        </PaginationButton>
                    )
            }
            {
                currentPage < totalPages - 4 && <li className="pagination_dots">
                    ...
                </li>
            }
            {
                totalPages > 1 && <PaginationButton href={{pathname: "/admin", query: {page: totalPages}}}
                                                    disabled={currentPage === totalPages}
                                                    className={clsx(currentPage !== totalPages ? "pagination_enabled_btn_pointer" : "pagination_disabled_btn", "pagination_btn")}>
                    {totalPages}
                </PaginationButton>
            }
            <PaginationButton href={{pathname: '/admin', query: {page: currentPage + 1}}} disabled={!isNextEnabled}
                              className={clsx(isNextEnabled ? "pagination_enabled_btn_pointer" : "pagination_disabled_btn", "pagination_next_btn")}>
                Next
            </PaginationButton>
        </ul>
    </nav>
}