"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ChatWithDataPage() {
  const [question, setQuestion] = useState("");
  const [sql, setSql] = useState("");
  const [rows, setRows] = useState<any[]>([]);
  const [cols, setCols] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const askQuestion = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setError("");
    setSql("");
    setRows([]);
    setCols([]);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_VANNA_API}/nlq`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Error fetching data");

      setSql(data.sql);
      setRows(data.rows || []);
      setCols(data.columns || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">💬 Chat with Data</h1>

      <Card className="p-4 space-y-4">
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question about invoices, vendors, payments..."
          className="w-full h-24 border rounded p-3"
        />
        <Button onClick={askQuestion} disabled={loading}>
          {loading ? "Thinking..." : "Ask"}
        </Button>
      </Card>

      {error && (
        <div className="text-red-500 font-medium border p-3 rounded bg-red-50">
          ❌ {error}
        </div>
      )}

      {sql && (
        <Card className="p-4">
          <h2 className="text-lg font-semibold mb-2">🧠 Generated SQL</h2>
          <pre className="bg-gray-100 p-3 rounded overflow-x-auto text-sm">
            {sql}
          </pre>
        </Card>
      )}

      {rows.length > 0 && (
        <Card>
          <CardContent className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {cols.map((c) => (
                    <th
                      key={c}
                      className="border-b border-gray-200 px-3 py-2 text-left font-semibold"
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    {cols.map((c) => (
                      <td key={c} className="border-b px-3 py-2">
                        {r[c]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
