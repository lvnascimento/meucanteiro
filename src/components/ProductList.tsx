import { useProducts } from "@/hooks/useProducts";
import { useApplicationContext } from "./ApplicationContext";
import { ProductGrid } from "./ProductGrid";

// Lista de recomendações: busca os produtos do mês/localização atuais
// e delega a exibição ao ProductGrid.
export function ProductList() {
    const { month, location } = useApplicationContext();
    const { products, isLoading } = useProducts(month, location);

    return (
        <ProductGrid
            products={products}
            isLoading={isLoading}
            emptyMessage="Nenhum produto encontrado para este período."
        />
    );
}