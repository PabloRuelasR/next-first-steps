import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Esta es la pagina sobre nosotros',
    description: 'Esta es la pagina sobre nosotros',
};

export default function AboutPage() {
    return (
        <h1 className="text-7xl text-center">About Page</h1>
    )
}