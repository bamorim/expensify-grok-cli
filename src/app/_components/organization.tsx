"use client";

import { useState } from "react";

import { api } from "~/trpc/react";

export function OrganizationManager() {
  const [organizations] = api.organization.getUserOrganizations.useSuspenseQuery();
  const utils = api.useUtils();
  const [name, setName] = useState("");
  const createOrganization = api.organization.create.useMutation({
    onSuccess: async () => {
      await utils.organization.invalidate();
      setName("");
    },
  });

  return (
    <div className="w-full max-w-xs">
      <h2 className="text-xl font-bold mb-4">Organizations</h2>
      {organizations.length > 0 ? (
        <div className="mb-4">
          <p>Your organizations:</p>
          <ul className="list-disc list-inside">
            {organizations.map((org) => (
              <li key={org.id}>{org.name}</li>
            ))}
          </ul>
        </div>
      ) : (
        <p>You have no organizations yet.</p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          createOrganization.mutate({ name });
        }}
        className="flex flex-col gap-2"
      >
        <input
          type="text"
          placeholder="Organization Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-full bg-white/10 px-4 py-2 text-white"
        />
        <button
          type="submit"
          className="rounded-full bg-white/10 px-10 py-3 font-semibold transition hover:bg-white/20"
          disabled={createOrganization.isPending}
        >
          {createOrganization.isPending ? "Creating..." : "Create Organization"}
        </button>
      </form>
    </div>
  );
}
