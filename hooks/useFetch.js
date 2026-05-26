"use client";

import { useState } from "react";
import { toast } from "sonner";

export function useFetch(cb) {

  const [loading, setLoading] = useState(false);

  const [data, setData] = useState(null);

  const [error, setError] = useState(null);

  const fn = async (...args) => {

    setLoading(true);

    try {

      const resp = await cb(...args);

      setData(resp);

      setError(null);

      return resp;

    } catch (error) {

      setError(error);

      toast.error(error.message);

    } finally {

      setLoading(false);
    }
  };

  return {
    data,
    loading,
    error,
    fn,
    setData,
  };
}

export default useFetch;