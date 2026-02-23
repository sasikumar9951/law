// Map for admin service (with subCategory and extra fields)
export function mapAdminServiceResponse(service: any) {
  return {
    id: service.id,
    name: service.name,
    slug: service.slug,
    description: service.description,
    isActive: service.isActive,
    contentJson: service.contentJson,
    categoryName: service.categoryName,
    subCategoryId: service.subCategoryId,
    subCategory: service.subCategory
      ? {
          id: service.subCategory.id,
          name: service.subCategory.name,
          slug: service.subCategory.slug,
          categoryId: service.subCategory.categoryId,
          createdAt: service.subCategory.createdAt?.toISOString?.() ?? service.subCategory.createdAt,
          updatedAt: service.subCategory.updatedAt?.toISOString?.() ?? service.subCategory.updatedAt,
        }
      : null,
    formId: service.formId,
    heroTitle: service.heroTitle,
    heroSubtitle: service.heroSubtitle,
    heroImage: service.heroImage,
    contentImage: service.contentImage,
    metaTitle: service.metaTitle,
    metaDescription: service.metaDescription,
    enableDraftButton: service.enableDraftButton,
    enableSpeakButton: service.enableSpeakButton,
    createdAt: service.createdAt?.toISOString?.() ?? service.createdAt,
    updatedAt: service.updatedAt?.toISOString?.() ?? service.updatedAt,
    category: service.category
      ? {
          id: service.category.id,
          name: service.category.name,
          slug: service.category.slug,
          subCategories: [],
          createdAt: service.category.createdAt?.toISOString?.() ?? service.category.createdAt,
          updatedAt: service.category.updatedAt?.toISOString?.() ?? service.category.updatedAt,
        }
      : undefined,
    form: service.form,
    faqs: Array.isArray(service.faqs)
      ? service.faqs.map((faq: any) => ({
          id: faq.id,
          serviceId: faq.serviceId,
          question: faq.question,
          answer: faq.answer,
          createdAt: faq.createdAt?.toISOString?.() ?? faq.createdAt,
          updatedAt: faq.updatedAt?.toISOString?.() ?? faq.updatedAt,
        }))
      : [],
    price: Array.isArray(service.price)
      ? service.price.map((price: any) => ({
          id: price.id,
          serviceId: price.serviceId,
          name: price.name,
          price: price.price,
          discountAmount: price.discountAmount,
          isCompulsory: price.isCompulsory,
          createdAt: price.createdAt?.toISOString?.() ?? price.createdAt,
          updatedAt: price.updatedAt?.toISOString?.() ?? price.updatedAt,
        }))
      : [],
    rating: Array.isArray(service.rating)
      ? service.rating.map((rating: any) => ({
          id: rating.id,
          serviceId: rating.serviceId,
          rating: rating.rating,
          createdAt: rating.createdAt?.toISOString?.() ?? rating.createdAt,
          updatedAt: rating.updatedAt?.toISOString?.() ?? rating.updatedAt,
        }))
      : [],
  };
}
// Shared mappers for service API responses
import { ServiceContent } from "@/types/api/services";

export function mapServiceResponse(service: any) {
  return {
    id: service.id,
    name: service.name,
    slug: service.slug,
    description: service.description,
    isActive: service.isActive,
    contentJson: service.contentJson as ServiceContent | null,
    categoryName: service.categoryName,
    metaTitle: service.metaTitle,
    metaDescription: service.metaDescription,
    formId: service.formId,
    createdAt: service.createdAt?.toISOString?.() ?? service.createdAt,
    updatedAt: service.updatedAt?.toISOString?.() ?? service.updatedAt,
    category: service.category
      ? {
          id: service.category.id,
          name: service.category.name,
          slug: service.category.slug,
          subCategories: service.category.subCategories || [],
          createdAt: service.category.createdAt?.toISOString?.() ?? service.category.createdAt,
          updatedAt: service.category.updatedAt?.toISOString?.() ?? service.category.updatedAt,
        }
      : undefined,
    form: service.form
      ? {
          id: service.form.id,
          name: service.form.name,
          description: service.form.description,
          schemaJson: service.form.schemaJson,
        }
      : undefined,
    faqs: Array.isArray(service.faqs)
      ? service.faqs.map((faq: any) => ({
          id: faq.id,
          serviceId: faq.serviceId,
          question: faq.question,
          answer: faq.answer,
          createdAt: faq.createdAt?.toISOString?.() ?? faq.createdAt,
          updatedAt: faq.updatedAt?.toISOString?.() ?? faq.updatedAt,
        }))
      : [],
    price: Array.isArray(service.price)
      ? service.price.map((price: any) => ({
          id: price.id,
          serviceId: price.serviceId,
          name: price.name,
          price: price.price,
          discountAmount: price.discountAmount,
          isCompulsory: price.isCompulsory,
          createdAt: price.createdAt?.toISOString?.() ?? price.createdAt,
          updatedAt: price.updatedAt?.toISOString?.() ?? price.updatedAt,
        }))
      : [],
    rating: Array.isArray(service.rating)
      ? service.rating.map((rating: any) => ({
          id: rating.id,
          serviceId: rating.serviceId,
          rating: rating.rating,
          createdAt: rating.createdAt?.toISOString?.() ?? rating.createdAt,
          updatedAt: rating.updatedAt?.toISOString?.() ?? rating.updatedAt,
        }))
      : [],
    testimonials: Array.isArray(service.testimonials)
      ? service.testimonials.map((t: any) => ({
          id: t.id,
          serviceId: t.serviceId,
          author: t.author || null,
          role: t.role || null,
          text: t.text,
          rating: t.rating || null,
          isFeatured: t.isFeatured,
          order: t.order || null,
          createdAt: t.createdAt?.toISOString?.() ?? t.createdAt,
          updatedAt: t.updatedAt?.toISOString?.() ?? t.updatedAt,
        }))
      : [],
  };
}