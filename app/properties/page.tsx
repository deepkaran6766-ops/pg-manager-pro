"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, Plus } from "lucide-react";

export default function PropertiesPage() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold flex items-center gap-3">
            <Building2 className="text-blue-600" size={36} />
            Properties
          </h1>

          <p className="text-slate-500 mt-2">
            Manage all your PG properties
          </p>
        </div>

        <Button className="gap-2">
          <Plus size={18} />
          Add Property
        </Button>
      </div>

      <Card className="border-dashed border-2">
        <CardContent className="flex flex-col items-center justify-center py-20">
          <Building2
            size={70}
            className="text-slate-300 mb-6"
          />

          <h2 className="text-2xl font-bold">
            No Properties Yet
          </h2>

          <p className="text-slate-500 mt-3">
            Click "Add Property" to create your first PG.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}