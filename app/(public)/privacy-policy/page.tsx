import { pageSharing } from "@/lib/seo/metadata";
import { Metadata } from "next";
import { CONTACT_INFO } from "@/constants/contact";
import PageArt from "@/components/PublicComponents/ui/PageArt";

export const metadata: Metadata = {
  title: `Privacy Policy | ${CONTACT_INFO.companyName}`,
  description: `Read how ${CONTACT_INFO.companyName} collects, uses and protects your personal data, which cookies we use and how to contact us about your privacy.`,
  alternates: {
    canonical: "https://www.growthikmedia.com/privacy-policy/",
  },
  ...pageSharing({
    title: `Privacy Policy | ${CONTACT_INFO.companyName}`,
    description: `Read how ${CONTACT_INFO.companyName} collects, uses and protects your personal data, which cookies we use and how to contact us about your privacy.`,
    path: "/privacy-policy/",
  }),
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen px-4 pb-24 pt-28">
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <PageArt name="policy" priority className="not-prose float-none mb-8 max-w-[16rem]! mx-auto sm:float-right sm:ml-8" />
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-(--text-primary)">
          Privacy Policy
        </h1>
        <p className="text-(--text-secondary) mb-6">
          Last updated: 30 December 2026
        </p>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-(--text-primary)">
            1. Introduction
          </h2>
          <p className="text-(--text-secondary)">
            Welcome to {CONTACT_INFO.companyName}. We respect your privacy and
            are committed to protecting your personal data. This privacy policy
            will inform you about how we look after your personal data when you
            visit our website.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-(--text-primary)">
            2. Data We Collect
          </h2>
          <p className="text-(--text-secondary)">
            We may collect, use, store and transfer different kinds of personal
            data about you which we have grouped together as follows:
          </p>
          <ul className="list-disc ml-6 text-(--text-secondary)">
            <li>Identity Data (name, username)</li>
            <li>Contact Data (email address, telephone numbers)</li>
            <li>Technical Data (IP address, browser type, location)</li>
            <li>Usage Data (information about how you use our website)</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-(--text-primary)">
            3. How We Use Your Data
          </h2>
          <p className="text-(--text-secondary)">
            We will only use your personal data when the law allows us to. Most
            commonly, we will use your personal data in the following
            circumstances:
          </p>
          <ul className="list-disc ml-6 text-(--text-secondary)">
            <li>To provide our services to you</li>
            <li>To improve our website and customer experience</li>
            <li>To communicate with you about your inquiries</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-(--text-primary)">
            4. Cookies, Analytics and Advertising
          </h2>
          <p className="text-(--text-secondary)">
            When you first visit, we ask whether you accept cookies. Your choice
            is saved in your browser. To change it, clear this site&apos;s data in
            your browser settings and visit again.
          </p>
          <ul className="list-disc ml-6 text-(--text-secondary)">
            <li>
              Google Tag Manager and Google Analytics measure visits, clicks and
              form activity. If you decline, Google receives limited signals
              without analytics or advertising cookies.
            </li>
            <li>
              Meta Pixel measures our Facebook and Instagram ads. It loads only
              after you accept.
            </li>
            <li>
              Our own visit log stores the page, the referring site, the browser
              type and a shortened IP address.
            </li>
            <li>
              When you send a website form, we also record how you reached us,
              such as the campaign link or referring site.
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-(--text-primary)">5. Contact Us</h2>
          <p className="text-(--text-secondary)">
            If you have any questions about this privacy policy or our privacy
            practices, please contact us at:
            <br />
            Email: {CONTACT_INFO.email.info}
            <br />
            Phone: {CONTACT_INFO.phone.primary}
          </p>
        </section>
      </div>
    </div>
  );
}
