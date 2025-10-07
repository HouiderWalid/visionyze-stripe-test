import Link from "next/link";
import React from "react";

type Props = {
    className?: string;
    href: any;
    disabled?: boolean;
    children?: React.ReactNode;
}

export default function PaginationButton(props: Props) {
    return <li>
        {
            props.disabled
                ? <span className={props.className}>{props.children}</span>
                : <Link href={props.href} className={props.className}>
                    {props.children}
                </Link>
        }
    </li>
}