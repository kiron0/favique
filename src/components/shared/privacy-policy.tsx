"use client"

import { siteConfig } from "@/config"

import { Banner } from "@/components/banner"

const steps = [
  "Review what information is collected",
  "Check which third-party services are used",
  "Read this page again if policies change",
] as const

export function PrivacyPolicy() {
  return (
    <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
      <Banner
        label="Privacy Policy"
        title="Understand how privacy is handled on this site."
        description="This privacy policy outlines how we handle your data and privacy when using our website."
        steps={[...steps]}
      />
      <div className="mx-auto w-full max-w-7xl space-y-20">
        <div className="mx-4 flex-col space-y-12 xl:mx-0">
          <div className="w-full max-w-4xl space-y-4 md:space-y-6">
            <h2 className="text-xl font-bold md:text-2xl">Summary</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>We do not collect any personal information.</li>
              <li>
                Images, text, and colors you use in the tools are processed in
                your browser and are never uploaded to our servers.
              </li>
              <li>We use 3rd party services which use cookies.</li>
              <li>
                We use 3rd party services which collect website usage data.
              </li>
              <li>We use 3rd party services which display ads.</li>
            </ul>
            <h2 className="text-xl font-bold md:text-2xl">
              3rd Party Services
            </h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>Vercel (hosting and Vercel Web Analytics)</li>
              <li>Google AdSense (advertising)</li>
              <li>Google Fonts (font files for the text and OG tools)</li>
              <li>jsDelivr (Twemoji graphics for the emoji tool)</li>
            </ul>
            <h2 className="text-xl font-bold md:text-2xl">Website Visitors</h2>
            <p>
              Like most website operators, {siteConfig.capitalizeName} collects
              non-personally-identifying information of the sort that web
              browsers and servers typically make available, such as the browser
              type, language preference, referring site, and the date and time
              of each visitor request. {siteConfig.capitalizeName}&apos;s
              purpose in collecting non-personally identifying information is to
              better understand how {siteConfig.capitalizeName}&apos;s visitors
              use its website. From time to time, {siteConfig.capitalizeName}{" "}
              may release non-personally-identifying information in the
              aggregate, e.g., by publishing a report on trends in the usage of
              its website.
            </p>
            <h2 className="text-xl font-bold md:text-2xl">
              Aggregated Statistics
            </h2>
            <p>
              {siteConfig.capitalizeName} may collect statistics about the
              behavior of visitors to its website. For instance,{" "}
              {siteConfig.capitalizeName} may monitor the most popular pages on
              its website and may display this information publicly or provide
              it to others. However, {siteConfig.capitalizeName} does not
              disclose personally-identifying information.
            </p>
            <h2 className="text-xl font-bold md:text-2xl">Cookies</h2>
            <p>
              A cookie is a string of information that a website stores on a
              visitor&apos;s computer, and that the visitor&apos;s browser
              provides to the website each time the visitor returns.{" "}
              {siteConfig.capitalizeName} does not set tracking cookies itself,
              but the advertising partners listed above may. Visitors who do not
              wish to have cookies placed on their computers should set their
              browsers to refuse cookies before using{" "}
              {siteConfig.capitalizeName}, with the drawback that some ads or
              features may not work properly.
            </p>
            <h2 className="text-xl font-bold md:text-2xl">Ads</h2>
            <p>
              Ads appearing on any of our websites may be delivered to users by
              advertising partners, who may set cookies. These cookies allow the
              ad server to recognize your computer each time they send you an
              online advertisement to compile information about you or others
              who use your computer. This information allows ad networks to,
              among other things, deliver targeted advertisements that they
              believe will be of most interest to you. This Privacy Policy
              covers the use of cookies by {siteConfig.capitalizeName} and does
              not cover the use of cookies by any advertisers.
            </p>
            <h2 className="text-xl font-bold md:text-2xl">
              Privacy Policy Changes
            </h2>
            <p>
              Although most changes are likely to be minor,{" "}
              {siteConfig.capitalizeName} may change its Privacy Policy from
              time to time, at its sole discretion. {siteConfig.capitalizeName}{" "}
              encourages visitors to frequently check this page for any changes
              to its Privacy Policy. Your continued use of this site after any
              change in this Privacy Policy will constitute your acceptance of
              such change.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
