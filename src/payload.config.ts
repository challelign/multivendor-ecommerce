import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import { en } from "@payloadcms/translations/languages/en";
import { fileURLToPath } from "url";
import sharp from "sharp";

import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Categories } from "./collections/Categories";
import { Products } from "./collections/Products";
import { Tags } from "./collections/Tags";
import { Tenants } from "./collections/Tenants";
import { Attributes } from "./collections/Attributes";
import { Locations } from "./collections/Locations";
import { PricingPlans } from "./collections/PricingPlans";
import { Payments } from "./collections/Payments";
import { Reviews } from "./collections/Reviews";
import { Conversations } from "./collections/Conversations";
import { Messages } from "./collections/Messages";
import { SearchLogs } from "./collections/SearchLogs";
import { payloadCloudPlugin } from "@payloadcms/payload-cloud";
import { multiTenantPlugin } from "@payloadcms/plugin-multi-tenant";
import { nodemailerAdapter } from "@payloadcms/email-nodemailer";
import type { Config } from "./payload-types";
import { isSuperAdmin } from "./lib/access";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_APP_URL,
  email:
    process.env.SMTP_HOST && process.env.SMTP_PASS
      ? nodemailerAdapter({
          defaultFromAddress: "info@hulubedej.com",
          defaultFromName: "hulubedej",
          transportOptions: {
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT) || 587,
            auth: {
              user: process.env.SMTP_USER || "",
              pass: process.env.SMTP_PASS || "",
            },
          },
        })
      : undefined,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      // The `BeforeLogin` component renders a message that you see while logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      beforeLogin: ["@/components/admin/BeforeLogin.tsx#BeforeLogin"],
      afterLogin: ["@/components/admin/AfterLogin.tsx#AfterLogin"],
      // The `BeforeDashboard` component renders the 'welcome' block that you see after logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      beforeDashboard: [
        { path: "/components/admin/BeforeDashboard.tsx#BeforeDashboard" },
      ],
      actions: [
        {
          // path: "/components/admin/actions.tsx#AdminActions",
          path: "@/components/admin/logout.tsx#Logout",
        },
      ],
      header: [{ path: "/components/admin/header.tsx#HeaderBanner" }],
      graphics: {
        Logo: "@/components/admin/Logo.tsx#Logo",
        Icon: "@/components/admin/Icon.tsx#Icon",
      },
      providers: ["@/components/admin/LocaleSyncProvider#LocaleSyncProvider"],
    },
  },
  i18n: {
    supportedLanguages: {
      en,
      // @ts-expect-error - 'am' is not a standard Payload locale
      am: {
        ...en,
        translations: {
          ...en.translations,
          general: {
            ...en.translations.general,
            thisLanguage: "Amharic (አማርኛ)",
          },
          "plugin-multi-tenant": {
            "nav-tenantSelector-label": "ሱቆች",
          },
        },
      },
    },
    translations: {
      en: {
        ...en.translations,
        general: {
          ...en.translations.general,
          basicInfo: "Basic Info (1)",
          mediaDetails: "Media & Details (2)",
          pricingPlans: "Listing & Pricing Plans (3)",
        },
      },
      am: {
        ...en.translations,
        general: {
          ...en.translations.general,
          thisLanguage: "Amharic (አማርኛ)",
          save: "መዝግብ",
          cancel: "ሰርዝ",
          create: "ፍጠር",
          delete: "ሰርዝ",
          basicInfo: "መሰረታዊ መረጃ (1)",
          mediaDetails: "ሚዲያ እና ዝርዝሮች (2)",
          pricingPlans: "ዝርዝር እና የዋጋ አሰጣጥ እቅዶች (3)",
        },
        "plugin-multi-tenant": {
          "nav-tenantSelector-label": "ሱቆች",
        },
      },
    } as any,
  },
  collections: [
    Users,
    Media,
    Categories,
    Attributes,
    Products,
    Tags,
    Tenants,
    Locations,
    PricingPlans,
    Payments,
    Reviews,
    Conversations,
    Messages,
    SearchLogs,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || "",
  }),
  localization: {
    locales: [
      {
        label: "English",
        code: "en",
      },
      {
        label: "Amharic",
        code: "am",
      },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  sharp,
  plugins: [
    payloadCloudPlugin(),
    multiTenantPlugin<Config>({
      collections: {
        products: {},
        reviews: {},
        conversations: {},
        messages: {},
        media: {},
      },
      tenantsArrayField: {
        includeDefaultField: false,
      },
      userHasAccessToAllTenants: (user) => isSuperAdmin(user),
    }),
  ],
});
