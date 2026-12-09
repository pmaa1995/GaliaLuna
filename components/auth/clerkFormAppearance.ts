// Colors and shape come from the storefront tokens; layout details live in app/storefront.css (.auth .cl-*).
export const clerkFormAppearance = {
  variables: {
    colorPrimary: "#171614",
    colorText: "#171614",
    colorTextSecondary: "#564c44",
    colorBackground: "#f5f0e8",
    colorInputBackground: "#f5f0e8",
    colorInputText: "#171614",
    colorDanger: "#a8453b",
    borderRadius: "0px",
    fontFamily: "var(--font-inter), system-ui, sans-serif",
    fontSize: "0.875rem",
  },
  layout: {
    logoPlacement: "none",
  },
  elements: {
    rootBox: "w-full",
    cardBox: "w-full",
  },
} as const;
