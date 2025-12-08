import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Disable static generation - products page must be dynamic to query database
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Products | CV. Adhi Perkasa Alumindo",
  description: "Explore our range of quality aluminum products including garage doors, sun louvres, folding doors, and more.",
};

async function getProducts() {
  const products = await prisma.product.findMany({
    where: { isPublished: true },
    include: {
      category: true,
      images: {
        orderBy: { order: "asc" },
        take: 1,
      },
    },
    orderBy: [{ isFeatured: "desc" }, { order: "asc" }],
  });
  return products;
}

async function getCategories() {
  const categories = await prisma.category.findMany({
    where: {
      products: {
        some: { isPublished: true },
      },
    },
    orderBy: { order: "asc" },
  });
  return categories;
}

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Discover our comprehensive range of high-quality aluminum products
            designed for durability and elegance.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Categories Filter */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            <Badge variant="default" className="cursor-pointer">
              All Products
            </Badge>
            {categories.map((category: typeof categories[number]) => (
              <Badge
                key={category.id}
                variant="outline"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
              >
                {category.name}
              </Badge>
            ))}
          </div>
        )}

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No products available at the moment.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product: typeof products[number]) => (
              <Link key={product.id} href={`/products/${product.slug}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                  <div className="aspect-[4/3] relative overflow-hidden rounded-t-lg bg-muted">
                    {product.images[0] ? (
                      <Image
                        src={product.images[0].url}
                        alt={product.images[0].alt || product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        No Image
                      </div>
                    )}
                    {product.isFeatured && (
                      <Badge className="absolute top-2 right-2">Featured</Badge>
                    )}
                  </div>
                  <CardHeader className="pb-2">
                    <div className="text-xs text-muted-foreground mb-1">
                      {product.category?.name}
                    </div>
                    <CardTitle className="text-lg line-clamp-2">
                      {product.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {product.shortDescription || product.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
