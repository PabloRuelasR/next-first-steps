import type { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Esta es la pagina de contacto',
    description: 'Esta es la pagina de contacto',
};

export default function ContactPage() {
    return (
        <h1 className="text-7xl text-center">Contact Page</h1>
    );
}