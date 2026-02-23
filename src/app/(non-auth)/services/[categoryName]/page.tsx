
import prisma from "@/lib/prisma";
// ...existing code...
import ServiceCard from "@/components/non-auth-comp/ServiceCard";
import CategoryKnowMore from "@/components/category-know-more";
import Fifth from "@/components/non-auth-comp/fifth";
import Tenth from "@/components/non-auth-comp/tenth";
import { fetchActiveServicesByCategory } from "@/lib/service-fetchers";

export default async function CategoryPage({ params }: { params: Promise<any> }) {
  const { categoryName } = await params;

  const category = await prisma.serviceCategory.findFirst({
    where: { slug: categoryName },
    select: { id: true, name: true, slug: true },
  });

  const services = await fetchActiveServicesByCategory(categoryName);

  return (
    <main className="flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-xl p-6 mt-8">
          <div className="mb-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              {category?.name || "Services"}
            </h1>
            <p className="text-gray-600 mt-2">
              Choose from curated legal services under this category.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Services</h2>
            <ul>
              {services.map((service: any) => (
                <li key={service.id} className="mb-6">
                  <ServiceCard service={service} />
                  <CategoryKnowMore
                    href={`/services/${service.category.slug}/${service.slug}`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Testimonials */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Fifth />
        </div>
        {/* Full-width CTA/footer block at bottom */}
        <Tenth />
      </div>
    </main>
  );
}
