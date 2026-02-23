"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
// ...existing code...
import { ApiFormResponse } from "@/types/api/forms";

const Page = () => {
  const [responses, setResponses] = useState<ApiFormResponse[]>([]);
  useEffect(() => {
    const run = async () => {
      const res = await fetch(
        "/api/admin/forms/type/LAWYER_REGISTRATION/responses"
      );
      if (res.ok) {
        const data = await res.json();
        setResponses(data);
      }
    };
    run();
  }, []);
  // ...existing code...

  return (
    <div className="min-h-screen bg-blue-50">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-blue-900 mb-2">
              Lawyer Inquiries
            </h1>
            <p className="text-blue-700">
              View and manage lawyer registration submissions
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
                  Lawyer registration form submissions and details
                </p>
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow className="border-blue-100">
                  <TableHead className="text-blue-800">Date & Time</TableHead>
                  <TableHead className="text-blue-800">Survey Info</TableHead>
                  <TableHead className="text-right text-blue-800">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                  {/* Table rows go here */}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );

};

export default Page;
