export type LegalPolicyKey =
  | "terms"
  | "privacy"
  | "refundPolicy"
  | "digitalLicense"
  | "shippingPolicy"
  | "copyrightDmca";

export interface LegalPolicySection {
  title: string;
  body: readonly string[];
}

export interface LegalPolicyContent {
  eyebrow: string;
  title: string;
  description: string;
  updatedLabel: string;
  sections: readonly LegalPolicySection[];
}

export const LEGAL_POLICY_NOTICE = "Current Posterium policy";

export const LEGAL_CONSERVATIVE_NOTE =
  "These terms describe the current Posterium request flow and may be updated as the service, payment process, delivery options or legal requirements change.";

export const LEGAL_POLICIES: Record<LegalPolicyKey, LegalPolicyContent> = {
  terms: {
    eyebrow: "Posterium policy",
    title: "Terms of Service",
    description:
      "Terms for the current Posterium custom poster request flow.",
    updatedLabel: "Last updated: May 2026",
    sections: [
      {
        title: "Scope",
        body: [
          "Posterium currently focuses on custom automotive posters. Worldwide/global requests are for digital custom poster files only.",
          "Customers in Ex-YU/Balkan may request either a digital poster file or Print + Digital, where local print handling is available after review.",
          "Worldwide physical shipping is not available.",
        ],
      },
      {
        title: "Manual Request Flow",
        body: [
          "Submitting a request does not create an automatic checkout or immediate payment obligation.",
          "The current flow is: request, owner review, preview, manual payment instructions/link/invoice/agreement, then final delivery.",
          "For Kosovo/on-request print cases, price, delivery and payment method are manually confirmed before any payment.",
        ],
      },
      {
        title: "Customer Responsibilities",
        body: [
          "Customers must own or have permission to use uploaded photos, reference photos, text and other supplied material.",
          "Customers should review previews carefully before approving final delivery.",
          "Final digital files are for personal use only unless Posterium agrees otherwise in writing.",
        ],
      },
      {
        title: "Service Limits",
        body: [
          "Posterium may pause, decline or request more information for requests that are unclear, outside the current offer, or raise rights, delivery or payment concerns.",
          LEGAL_CONSERVATIVE_NOTE,
        ],
      },
    ],
  },
  privacy: {
    eyebrow: "Posterium policy",
    title: "Privacy Policy",
    description:
      "Privacy notice for request forms, contact email and internal analytics.",
    updatedLabel: "Last updated: May 2026",
    sections: [
      {
        title: "Data We May Collect",
        body: [
          "Posterium request forms may collect customer name, email, phone, country, delivery details for print requests, car details, poster brief details, photo instructions and uploaded/reference photo details.",
          "Email or contact messages may include any information the customer chooses to send.",
          "For Print + Digital requests, delivery information is used only to review local delivery feasibility and prepare the manual order process.",
        ],
      },
      {
        title: "Analytics",
        body: [
          "Posterium may use first-party internal analytics events such as page views, CTA clicks, funnel selections and submit status.",
          "Private customer data such as email, phone, address, postal code, uploaded file names, personal text and photo instructions should not be sent in analytics events.",
          "UTM/referrer information may be stored for basic attribution where available.",
        ],
      },
      {
        title: "Data Use",
        body: [
          "Data is used to review the request, communicate with the customer, prepare a preview, confirm manual payment instructions and complete final digital or local print delivery.",
          "Digital poster delivery is available worldwide. Printed poster handling is limited to Ex-YU/Balkan and any on-request cases confirmed manually.",
        ],
      },
      {
        title: "Privacy Limits",
        body: [
          "Retention periods, processors, customer-rights handling, international transfers and cookie or consent requirements may vary by country and applicable law.",
          "Customers can contact Posterium to ask about access, correction or deletion where applicable.",
          LEGAL_CONSERVATIVE_NOTE,
        ],
      },
    ],
  },
  refundPolicy: {
    eyebrow: "Posterium policy",
    title: "Refund Policy",
    description:
      "Refund and cancellation terms for custom digital and local print poster work.",
    updatedLabel: "Last updated: May 2026",
    sections: [
      {
        title: "Before Payment",
        body: [
          "No payment is required when the customer first submits a poster request.",
          "Posterium reviews the request first and sends a preview or follow-up instructions before manual payment instructions/link/invoice/agreement.",
        ],
      },
      {
        title: "Custom Work",
        body: [
          "Custom poster work is prepared for a specific customer, vehicle and brief.",
          "Refund and cancellation rules may differ before preview approval, after preview approval, after confirmed payment and after final digital delivery or local print production.",
          "Printed poster requests are available only for Ex-YU/Balkan and depend on local delivery confirmation.",
        ],
      },
      {
        title: "On-Request Cases",
        body: [
          "For Kosovo/on-request print cases, price, delivery and payment method are manually confirmed before any payment.",
          "No worldwide physical shipping is offered.",
        ],
      },
      {
        title: "Policy Limits",
        body: [
          "Refund and cancellation handling depends on the stage of custom work, preview approval, payment confirmation and whether any local print production has started.",
          "Chargebacks, consumer-rights and tax handling may vary by payment method, customer location and applicable law.",
          LEGAL_CONSERVATIVE_NOTE,
        ],
      },
    ],
  },
  digitalLicense: {
    eyebrow: "Posterium policy",
    title: "Digital License Terms",
    description:
      "License terms for final custom digital poster files.",
    updatedLabel: "Last updated: May 2026",
    sections: [
      {
        title: "Personal-Use License",
        body: [
          "Final digital poster files are provided for the customer's personal use only unless Posterium agrees otherwise in writing.",
          "Personal use may include saving the file, printing locally for personal display and sharing a reasonable preview image for personal, non-commercial use.",
          "Resale, sublicensing, commercial use, merch use, marketplace listing or redistribution is not allowed unless agreed in writing.",
        ],
      },
      {
        title: "Worldwide Digital Delivery",
        body: [
          "Worldwide/global Posterium requests are for digital custom poster files only.",
          "Digital files are delivered after owner review, preview, manual payment confirmation and final preparation.",
        ],
      },
      {
        title: "Photo and Rights Responsibility",
        body: [
          "Customers must own or have permission to use uploaded or referenced photos and any text or material they provide.",
          "Customers should not upload or reference third-party material they do not have permission to use.",
        ],
      },
      {
        title: "License Limits",
        body: [
          "This license covers personal-use custom poster files. Commercial, resale, merchandise or marketplace use requires a separate written agreement.",
          "Posterium may refuse, pause or revise requests that appear to rely on material the customer does not have permission to use.",
          LEGAL_CONSERVATIVE_NOTE,
        ],
      },
    ],
  },
  shippingPolicy: {
    eyebrow: "Posterium policy",
    title: "Shipping Policy",
    description:
      "Delivery policy for digital worldwide delivery and local Ex-YU/Balkan print delivery.",
    updatedLabel: "Last updated: May 2026",
    sections: [
      {
        title: "Digital Worldwide",
        body: [
          "Worldwide/global customers receive a digital custom poster file only.",
          "Digital delivery is handled by email or file delivery after review, preview, manual payment confirmation and final preparation.",
        ],
      },
      {
        title: "Print + Digital Ex-YU/Balkan",
        body: [
          "Printed posters are available only for supported Ex-YU/Balkan requests as Print + Digital.",
          "Local print delivery depends on the delivery country, address, final product choice and manual confirmation.",
          "Kosovo/on-request print cases require manual confirmation of price, delivery and payment method before any payment.",
        ],
      },
      {
        title: "No Worldwide Physical Shipping",
        body: [
          "Posterium does not offer worldwide physical shipping for printed posters.",
          "Customers outside Ex-YU/Balkan should request the digital file and print locally if desired.",
        ],
      },
      {
        title: "Delivery Limits",
        body: [
          "Delivery timing, carrier handling, damage claims, customs and local tax treatment can vary by country, address and confirmed delivery method.",
          "Posterium confirms local print delivery details manually before payment or final production.",
          LEGAL_CONSERVATIVE_NOTE,
        ],
      },
    ],
  },
  copyrightDmca: {
    eyebrow: "Posterium policy",
    title: "Copyright / DMCA Policy",
    description:
      "Copyright and takedown policy for customer-supplied photos and custom poster work.",
    updatedLabel: "Last updated: May 2026",
    sections: [
      {
        title: "Customer Photo Permission",
        body: [
          "Customers must own or have permission to use uploaded photos, reference photos, text, logos or other supplied material.",
          "Posterium may ask for clearer permission or replacement material before continuing a request.",
        ],
      },
      {
        title: "Third-Party Rights",
        body: [
          "Customers should not submit material that infringes another person's copyright, privacy, publicity, trademark or other rights.",
          "If a concern is raised, Posterium may pause review, request more information, replace material or decline a request.",
        ],
      },
      {
        title: "Takedown Contact Process",
        body: [
          "A copyright or rights concern should include the relevant work, the allegedly infringing material, contact information, a statement of authority and any supporting details.",
          "Posterium will review takedown or rights notices manually through the current contact process.",
        ],
      },
      {
        title: "Rights Review Limits",
        body: [
          "Posterium reviews copyright, takedown and rights concerns manually and may ask for additional information before deciding next steps.",
          "Requests may be paused, changed or declined if the supplied material appears to create copyright, privacy, publicity, trademark or other rights concerns.",
          LEGAL_CONSERVATIVE_NOTE,
        ],
      },
    ],
  },
};
