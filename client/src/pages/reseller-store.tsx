import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Loader2, Store } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StoreHeader } from "@/components/store-header";
import { useState } from "react";
import type { Product, Reseller } from "@shared/schema";
import { CheckoutModal } from "@/components/checkout-modal";
import { useStore } from "@/lib/store-context";

export default function ResellerStore() {
  const [match, params] = useRoute("/loja/:slug");
  const slug = params?.slug as string;
  const { addToCart } = useStore();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const { data: reseller, isLoading: resellerLoading } = useQuery<Reseller>({
    queryKey: ["/api/reseller", slug],
    enabled: !!slug,
  });

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/reseller/products", slug],
    enabled: !!slug,
  });

  const isLoading = resellerLoading || productsLoading;

  const handleBuyClick = (product: Product) => {
    // Adicionar resellerId ao produto para saber qual PIX usar
    const productWithSeller = {
      ...product,
      resellerId: reseller?.id || product.resellerId
    };
    console.log("[ResellerStore] Adicionando ao carrinho:", {
      productId: product.id,
      resellerId: reseller?.id,
      productWithSeller: productWithSeller
    });
    addToCart(productWithSeller);
    setIsCheckoutOpen(true);
  };

  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center min-h-screen"
        style={{
          background: "linear-gradient(135deg, #0a0e27 0%, #1a1a3e 50%, #0f0a2e 100%)",
        }}
      >
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  if (!reseller || !reseller.active) {
    return (
      <div
        className="flex items-center justify-center min-h-screen flex-col gap-4"
        style={{
          background: "linear-gradient(135deg, #0a0e27 0%, #1a1a3e 50%, #0f0a2e 100%)",
        }}
      >
        <Store className="w-16 h-16 text-gray-600" />
        <p className="text-2xl font-bold text-white">{!reseller ? "Loja não encontrada" : "Loja Indisponível"}</p>
        <p className="text-gray-400">{!reseller ? "Esta loja não existe ou foi desativada" : "Esta loja foi bloqueada e está indisponível no momento"}</p>
      </div>
    );
  }

  return (
    <>
      <CheckoutModal
        open={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        themeColor={reseller.themeColor || undefined}
        textColor="#FFFFFF"
      />

      <div className="min-h-screen" style={{ backgroundColor: "#121212" }}>
        <StoreHeader
          themeColor={reseller.themeColor || undefined}
          textColor="#FFFFFF"
          storeName={reseller.storeName || undefined}
          logoUrl={reseller.logoUrl || undefined}
        />

        <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Large Store Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            {reseller.storeName}
          </h1>
          <p className="text-gray-400 text-lg">
            Veja os produtos exclusivos desta loja
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 mb-4">Nenhum produto disponível nesta loja</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {products.map((product) => (
              <Card
                key={product.id}
                className="cursor-pointer hover-elevate transition-all"
                style={{
                  background: "rgba(30, 30, 30, 0.4)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }}
                onClick={() => window.location.href = `/loja/${slug}/produto/${product.id}`}
                data-testid={`card-product-${product.id}`}
              >
                <CardContent className="p-3">
                  {product.imageUrl && (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-28 object-cover rounded-lg mb-2"
                    />
                  )}
                  <h3 className="text-white font-semibold text-sm mb-1 line-clamp-1">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-green-400 font-bold text-sm">
                      R$ {parseFloat(product.currentPrice as any).toFixed(2)}
                    </p>
                    <p className="text-gray-500 text-xs line-through">
                      R$ {parseFloat(product.originalPrice as any).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      Suporte 7 dias
                    </span>
                    <span className={`text-xs ${product.stock && product.stock.trim() ? 'text-green-400' : 'text-red-400'}`}>
                      {product.stock && product.stock.trim() ? 'Disponível' : 'Esgotado'}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      </div>
    </>
  );
}
