import { ServiceContent } from "@/types/api/services";
import { computePricingSummary, formatCurrency } from "@/lib/pricing-utils";
import CategoryKnowMore from "@/components/category-know-more";
import React from "react";

type ServiceCardProps = {
  service: any;
};

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const pricing = computePricingSummary(service.price);
  const content = (service.contentJson as ServiceContent | null) || null;
  const deliverables = content?.blocks?.find(
    (b) => (b as any).type === "deliverables"
  ) as { type: string; items?: string[] } | undefined;
  const items =
    deliverables?.items && deliverables.items.length > 0
      ? deliverables.items
      : service.faqs.map((f: any) => f.question).slice(0, 6);

  return (
    <div
      className="h-full border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col"
    >
      <h2 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h2>
      {service.description?.trim() && (
        <p className="text-sm text-gray-600 mb-4 max-h-16 overflow-hidden">
          {service.description}
        </p>
      )}
      {pricing ? (
        <div className="mb-4">
          <div className="text-2xl font-extrabold text-gray-900">
            {formatCurrency(pricing.discounted)}
          </div>
          <div className="text-sm text-gray-500 mt-1">
            <span className="line-through mr-2">
              {formatCurrency(pricing.mrp)}
            </span>
            <span className="text-emerald-600 font-semibold">
              {pricing.discountPercent}% Off
            </span>
          </div>
        </div>
      ) : (
        <div className="mb-4 text-gray-700">Pricing available inside</div>
      )}
      <ul className="space-y-2 mb-6">
        {items.slice(0, 6).map((point: string) => (
          <li
            key={typeof point === 'string' ? point : undefined}
            className="flex items-start gap-2 text-sm text-gray-700"
          >
            <span className="text-emerald-500 mt-1">✓</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <CategoryKnowMore
        href={`/services/${service.category.slug}/${service.slug}`}
      />
    </div>
  );
};

export default ServiceCard;
