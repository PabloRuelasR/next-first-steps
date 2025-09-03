import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Esta es la pagina de precios',
    description: 'Esta es la pagina de precios',
};

export default function PricingPage() {
    return (
        <h1 className="text-7xl text-center">Pricing Page</h1>
    );
}