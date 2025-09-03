'use client';

import Link from 'next/link';
import style from './ActiveLink.module.css';
import { usePathname } from 'next/navigation';

interface Props {
    path: string;
    label: string;
}


export const ActiveLink = ({ path, label }: Props ) => {

    const pathname = usePathname();
    console.log({ pathname });

    return (
        <Link 
        href={ path } 
        className = { `${style.link} ${ (pathname == path) && style['active-link'] }` } >
            { label }
        </Link>
    )
}

