"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye } from "lucide-react";
import type { ApiFormResponse } from "@/types/api/forms";
import { isEnhancedSurveyResponse } from "@/types/api/forms";

interface AdminFormResponsesTableProps {
  readonly apiEndpoint: string;
  readonly pageTitle: string;
  readonly pageSubtitle: string;
  readonly responseSubtitle: string;
  readonly detailsRoutePrefix: string;
}

export default function AdminFormResponsesTable({
  apiEndpoint,
  pageTitle,
  pageSubtitle,
  responseSubtitle,
  detailsRoutePrefix,
}: AdminFormResponsesTableProps) {
  const [responses, setResponses] = useState<ApiFormResponse[]>([]);
  const [formId, setFormId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    const run = async () => {
      const res = await fetch(apiEndpoint);
      if (res.ok) {
        const data = await res.json();
        setResponses(data);
        if (data.length > 0) {
          setFormId(data[0].formId);
        }
      }
    };
    run();
  }, [apiEndpoint]);

  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(responses.length / pageSize));
  const paginatedResponses = responses.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="min-h-screen bg-blue-50">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-blue-900 mb-2">{pageTitle}</h1>
            <p className="text-blue-700">{pageSubtitle}</p>
          </div>
        </div>
        {/* Responses Card */}
        <div className="border border-blue-100 bg-white/90 backdrop-blur rounded-lg">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold text-blue-800">
                  Responses ({responses.length})
                </h2>
                <p className="text-blue-700 text-sm">{responseSubtitle}</p>
              </div>
            </div>
            <Table>
              <TableHeader>
                <TableRow className="border-blue-100">
                  <TableHead className="text-blue-800">Date & Time</TableHead>
                  <TableHead className="text-blue-800">Survey Info</TableHead>
                  <TableHead className="text-blue-800">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedResponses.map((response) => (
                  <TableRow key={response.id} className="border-blue-100">
                    <TableCell className="text-blue-900 font-medium">
                      {new Date(response.createdAt).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-blue-700">
                      {isEnhancedSurveyResponse(response.rawJson)
                        ? response.rawJson.surveyInfo?.title || "-"
                        : "-"}
                    </TableCell>
                    <TableCell>
                      {formId && (
                        <Link
                          href={`${detailsRoutePrefix}/${formId}/response/${response.id}`}
                          passHref
                        >
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                            <Eye className="w-4 h-4 mr-1" /> View
                          </Button>
                        </Link>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {/* Pagination */}
            {responses.length > pageSize && (
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-blue-700">
                  Showing {(currentPage - 1) * pageSize + 1}–
                  {Math.min(currentPage * pageSize, responses.length)} of {responses.length}
                </div>
                <nav className="flex items-center gap-2" aria-label="Pagination">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 1}
                    aria-label="First page"
                    className="border-blue-200 text-blue-700 hover:bg-blue-100"
                  >
                    First
                  </Button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <Button
                      key={p}
                      variant={p === currentPage ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(p)}
                      aria-current={p === currentPage ? "page" : undefined}
                      aria-label={`Page ${p}`}
                      className={
                        p === currentPage
                          ? "bg-blue-600 hover:bg-blue-700 text-white"
                          : "border-blue-200 text-blue-700 hover:bg-blue-100"
                      }
                    >
                      {p}
                    </Button>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}
                    aria-label="Last page"
                    className="border-blue-200 text-blue-700 hover:bg-blue-100"
                  >
                    Last
                  </Button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
