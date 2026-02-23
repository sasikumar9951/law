// Shared mappers for case API responses
export function mapCaseResponse(caseData: any) {
  return {
    id: caseData.id,
    status: caseData.status,
    isActive: caseData.isActive,
    customerName: caseData.customerName,
    customerEmail: caseData.customerEmail,
    customerPhone: caseData.customerPhone,
    isAutoNotificationOn: caseData.isAutoNotificationOn,
    createdAt: caseData.createdAt?.toISOString?.() ?? caseData.createdAt,
    updatedAt: caseData.updatedAt?.toISOString?.() ?? caseData.updatedAt,
    lawyerId: caseData.lawyerId,
    serviceId: caseData.serviceId,
    formResponseId: caseData.formResponseId,
    service: caseData.service
      ? {
          id: caseData.service.id,
          name: caseData.service.name,
          slug: caseData.service.slug,
          description: caseData.service.description,
          isActive: caseData.service.isActive,
          contentJson: caseData.service.contentJson,
          createdAt: caseData.service.createdAt?.toISOString?.() ?? caseData.service.createdAt,
          updatedAt: caseData.service.updatedAt?.toISOString?.() ?? caseData.service.updatedAt,
          categoryName: caseData.service.categoryName,
          formId: caseData.service.formId,
          category: caseData.service.category
            ? {
                id: caseData.service.category.id,
                name: caseData.service.category.name,
                slug: caseData.service.category.slug,
                createdAt: caseData.service.category.createdAt?.toISOString?.() ?? caseData.service.category.createdAt,
                updatedAt: caseData.service.category.updatedAt?.toISOString?.() ?? caseData.service.category.updatedAt,
              }
            : null,
        }
      : null,
    lawyer: caseData.lawyer
      ? {
          id: caseData.lawyer.id,
          name: caseData.lawyer.name,
          email: caseData.lawyer.email,
          phone: caseData.lawyer.phone,
        }
      : null,
    formResponse: caseData.formResponse
      ? {
          id: caseData.formResponse.id,
          rawJson: caseData.formResponse.rawJson,
        }
      : null,
    meetings:
      caseData.meetings?.map((meeting: any) => ({
        id: meeting.id,
        linkOrNumber: meeting.linkOrNumber,
        startTime: meeting.startTime?.toISOString?.() || null,
        endTime: meeting.endTime?.toISOString?.() || null,
        duration: meeting.duration,
        meetingNotes: meeting.meetingNotes,
        meetingName: meeting.meetingName,
        caseId: meeting.caseId,
        createdAt: meeting.createdAt?.toISOString?.() ?? meeting.createdAt,
        updatedAt: meeting.updatedAt?.toISOString?.() ?? meeting.updatedAt,
      })) || [],
  };
}