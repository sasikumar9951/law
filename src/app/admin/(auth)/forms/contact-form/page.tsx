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

const Page = () => {
  const [responses, setResponses] = useState<ApiFormResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [formId, setFormId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      const res = await fetch("/api/admin/forms/type/CONTACT_FORM/responses");
      if (res.ok) {
        const data = await res.json();
        setResponses(data);

        if (data.length > 0) {
          setFormId(data[0].formId);
        }
      }
      setLoading(false);
    };

    run();
  }, []);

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
            <h1 className="text-3xl font-bold text-blue-900 mb-2">
              Contact Form Responses
            </h1>
            <p className="text-blue-700">
              View and manage contact form submissions
            </p>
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
                <p className="text-blue-700 text-sm">
                  Contact form submissions and details
                </p>
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow className="border-blue-100">
                  <TableHead className="text-blue-800">
                    Date & Time
                  </TableHead>
                  <TableHead className="text-blue-800">
                    Survey Info
                  </TableHead>
                  <TableHead className="text-right text-blue-800">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={3}>Loading...</TableCell>
                  </TableRow>
                ) : paginatedResponses.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3}>No responses found.</TableCell>
                  </TableRow>
                ) : (
                  paginatedResponses.map((response) => (
                    <TableRow key={response.id}>
                      <TableCell>
                        {new Date(response.createdAt).toLocaleString()}
                      </TableCell>
                      <TableCell>{response.formId}</TableCell>
                      <TableCell className="text-right">
                        <Link href={`/admin/forms/${formId}/responses/${response.id}`}>
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
            {/* Pagination */}
            <div className="flex justify-end gap-2 mt-4">
              <Button
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                Prev
              </Button>
              <span className="text-sm px-2">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;