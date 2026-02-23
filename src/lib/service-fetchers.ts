import prisma from "@/lib/prisma";

export async function fetchActiveServicesByCategory(categorySlug: string) {
  return prisma.service.findMany({
    where: {
      isActive: true,
      category: { slug: categorySlug },
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      contentJson: true,
      category: { select: { slug: true, name: true } },
      price: {
        select: {
          price: true,
          discountAmount: true,
          isCompulsory: true,
        },
      },
      faqs: {
        select: { question: true, answer: true },
        take: 6,
      },
    },
  });
}

export async function fetchCategoriesWithServices() {
  return prisma.serviceCategory.findMany({
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      services: {
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          slug: true,
          description: true,
          contentJson: true,
          category: { select: { slug: true, name: true } },
          price: {
            select: {
              price: true,
              discountAmount: true,
              isCompulsory: true,
            },
          },
          faqs: {
            select: { question: true, answer: true },
            take: 6,
          },
        },
      },
    },
  });
}
