"use client";

import { useMutation } from "@tanstack/react-query";
import { connectVercel } from "../actions";

export function ConnectForm() {
  const connection = useMutation({
    mutationFn: async () => {
      const result = await connectVercel().catch(() => {
        throw new Error("Preflog could not start the Vercel connection. Try again shortly.");
      });

      if ("error" in result) throw new Error(result.error);
      window.location.assign(result.url);
    },
    networkMode: "always",
    retry: false,
  });

  return (
    <div className="account-form">
      {connection.error && <p className="form-error" role="alert">{connection.error.message}</p>}
      <button
        type="button"
        className="button primary"
        disabled={connection.isPending || connection.isSuccess}
        onClick={() => connection.mutate()}
      >
        {connection.isPending || connection.isSuccess ? "Opening Vercel…" : "Connect Vercel"}
      </button>
    </div>
  );
}
