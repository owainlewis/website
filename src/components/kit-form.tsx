"use client";

import { KIT_FORM_ID } from "@/lib/constants";

export function KitForm({
  buttonText = "Subscribe",
  className = "",
  surface = "ivory",
}: {
  buttonText?: string;
  className?: string;
  surface?: "dark" | "ivory";
}) {
  const isDark = surface === "dark";

  return (
    <form
      action={`https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`}
      method="post"
      data-sv-form={KIT_FORM_ID}
      className={`flex w-full min-w-0 flex-col gap-3 sm:flex-row ${className}`}
    >
      <input
        type="email"
        name="email_address"
        placeholder="you@company.com"
        required
        aria-label="Email address"
        className={`type-small min-w-0 flex-1 rounded-md px-4 py-3.5 transition-colors focus:outline-none ${
          isDark
            ? "border border-moss-strong bg-forest text-bone placeholder:text-sage/70 focus:border-bone"
            : "border border-ivory-rule-strong bg-paper-surface text-ink placeholder:text-stone-muted focus:border-deep-green"
        }`}
      />
      <button
        type="submit"
        className={`type-small cursor-pointer whitespace-nowrap rounded-md px-6 py-3.5 font-semibold transition-colors active:scale-[0.99] ${
          isDark
            ? "bg-lime text-night hover:bg-[#dcf780]"
            : "bg-deep-green text-bone hover:bg-deep-green-hover"
        }`}
      >
        {buttonText}
      </button>
    </form>
  );
}
