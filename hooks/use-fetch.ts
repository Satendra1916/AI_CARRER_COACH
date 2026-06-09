"use client";

import { useState } from "react";

export default function useFetch(fn: any) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const execute = async (...args: any[]) => {
    setLoading(true);
    setError(null);

    try {
      const result = await fn(...args);

      setData(result);

      return result;
    } catch (err: any) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    loading,
    error,
    fn: execute,
    setData,
  };
}