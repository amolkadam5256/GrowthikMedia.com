import React from "react";
import Link from "next/link";
import type { FAQ } from "./faqs";

/**
 * Guides written for questions customers type into Google and ask AI assistants.
 * Each one answers the question in the first paragraph. Prices are the ones
 * Growthik Media already publishes; platform rules link to the official page.
 */

const Source = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const Table = ({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) => (
  <div className="overflow-x-auto">
    <table>
      <thead>
        <tr>
          {head.map((cell) => (
            <th key={cell} scope="col">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const GUIDE_CONTENT: Record<string, React.ReactNode> = {
  "digital-marketing-cost-in-pune": (
    <div className="blog-content">
      <p className="lead">
        At Growthik Media, digital marketing in Pune starts from ₹25,000 per month for a small business package, and SEO on its
        own is typically ₹15,000 to ₹50,000 per month. Ad spend is separate: you pay that to Google or Meta. The right figure
        depends on how many channels you need, how competitive your market is and how much content has to be made.
      </p>
      <h2>Digital marketing charges in Pune: our published prices</h2>
      <Table
        head={["What you are buying", "Our price", "Best for"]}
        rows={[
          ["Starter package: local SEO, basic content, 2 social platforms, monthly report", "From ₹25,000 per month", "Small businesses and new brands"],
          ["Growth package: SEO, paid ads, conversion work, weekly updates", "From ₹65,000 per month", "Businesses already spending ₹50,000 to ₹2 lakh on ads"],
          ["Enterprise package: several channels, custom web work, dashboards", "From ₹1,50,000", "Established brands with large ad budgets"],
          ["SEO only", "Typically ₹15,000 to ₹50,000 per month", "Businesses that already run their own ads and social media"],
          [<Link key="web" href="/blog/website-cost-in-pune/">Business website</Link>, "₹8,000 to ₹1,50,000, one time", "Anyone without a working website"],
        ]}
      />
      <p>These are our prices, not a market average. Other agencies in Pune charge less or more, so compare the work included, not only the number.</p>
      <h2>What makes the price go up or down?</h2>
      <ul>
        <li><strong>Number of channels.</strong> SEO alone costs less than SEO, ads and social media together.</li>
        <li><strong>Competition.</strong> A dentist in one suburb needs less work than a real estate brand targeting all of Pune.</li>
        <li><strong>Content.</strong> Reels, photos and articles take time. If you shoot your own videos, the cost drops.</li>
        <li><strong>Condition of the website.</strong> A slow or unindexed site has to be repaired before ads or SEO can work well.</li>
      </ul>
      <h2>Is ad budget included in digital marketing charges?</h2>
      <p>
        Usually not. The agency fee pays for the work. The ad budget goes to the platform, and it is charged with GST in India.
        Read the separate guides on <Link href="/blog/google-ads-cost-in-india/">Google Ads cost</Link> and{" "}
        <Link href="/blog/instagram-facebook-ads-cost-in-india/">Instagram and Facebook ads cost</Link> before you fix a number.
      </p>
      <h2>How should a small business split its first budget?</h2>
      <ol>
        <li>Fix the website and Google Business Profile first. Every other channel sends people there.</li>
        <li>Pick one paid channel. Use Google if people already search for your service, and Meta if they need to see it first.</li>
        <li>Start local SEO at the same time, because it takes longer to show results.</li>
        <li>Add a second channel only when you know what one enquiry costs you.</li>
      </ol>
      <h2>Questions to ask before you pay any agency</h2>
      <ul>
        <li>What exactly will be done each month, in writing?</li>
        <li>Will the ad account, website and analytics be in my name?</li>
        <li>How will you count an enquiry?</li>
        <li>What happens to the work if I stop?</li>
      </ul>
      <p>
        The full checklist is in <Link href="/blog/how-to-choose-digital-marketing-agency-in-pune/">how to choose a digital marketing agency in Pune</Link>.
        For a figure for your own business, ask for a <Link href="/audit/">free growth audit</Link>.
      </p>
    </div>
  ),

  "google-ads-cost-in-india": (
    <div className="blog-content">
      <p className="lead">
        Google Ads has no fixed monthly price in India. You set an average daily budget, and Google charges you for clicks up to a
        monthly limit of 30.4 times that amount. Add 18% GST, plus a management fee if an agency runs the account. So ₹500 a day
        means up to ₹15,200 a month to Google, or ₹17,936 with GST.
      </p>
      <h2>Google Ads charges in India: what you actually pay for</h2>
      <Table
        head={["Cost", "Who gets it", "How it works"]}
        rows={[
          ["Ad spend", "Google", "You choose the daily budget and can change it at any time"],
          ["GST at 18%", "Government, through Google", "Added to purchases in India"],
          ["Management fee", "Your agency or freelancer", "Setup, keywords, ad copy, tracking and weekly changes"],
          ["Landing page", "Your web team", "One time, if the current page does not get enquiries"],
        ]}
      />
      <p>
        Google explains the 30.4 rule in <Source href="https://support.google.com/google-ads/answer/2375454?hl=en">Choose your bid and budget</Source>{" "}
        and the tax in <Source href="https://support.google.com/google-ads/answer/2375370?hl=en">Taxes in your country</Source>.
      </p>
      <h2>Google Ads cost per day and per month</h2>
      <Table
        head={["Daily budget", "Most Google can charge in a month", "With 18% GST"]}
        rows={[
          ["₹300", "₹9,120", "₹10,762"],
          ["₹500", "₹15,200", "₹17,936"],
          ["₹1,000", "₹30,400", "₹35,872"],
          ["₹2,000", "₹60,800", "₹71,744"],
        ]}
      />
      <p>On a busy day Google can spend up to twice your daily budget, but the monthly limit stays the same.</p>
      <h2>How do I work out my own Google Ads budget?</h2>
      <p>Use three numbers: the cost of one click, how many clicks become an enquiry, and how many enquiries become a customer.</p>
      <p>
        <strong>Example, not a promise:</strong> if a click costs ₹40 and 5 out of 100 visitors enquire, one enquiry costs ₹800.
        If one in four enquiries buys, one customer costs ₹3,200. That is good for a ₹40,000 service and bad for a ₹2,000 product.
      </p>
      <p>Google Keyword Planner shows estimated click prices for your own keywords and city. Use those figures, not a national average.</p>
      <h2>Why do some businesses pay less for the same click?</h2>
      <p>
        Google looks at ad quality as well as the bid, so a relevant ad can win a better place at a lower price. In practice this means:
      </p>
      <ul>
        <li>Group similar keywords and write an ad for each group.</li>
        <li>Send the click to a page about that exact service, not to the homepage.</li>
        <li>Add negative keywords such as &quot;free&quot;, &quot;jobs&quot; and &quot;course&quot; when they do not fit.</li>
        <li>Show ads only in areas you serve.</li>
      </ul>
      <h2>When is Google Ads the wrong choice?</h2>
      <p>
        If nobody searches for your product yet, search ads will have little to catch. A visual product such as clothing or décor often
        does better on Instagram first. Compare both in <Link href="/blog/google-ads-vs-meta-ads/">Google Ads vs Meta Ads</Link>.
      </p>
      <p>
        Want someone to check your account before you spend more? See our{" "}
        <Link href="/services/ppc-google-ads/">Google Ads management in Pune</Link>.
      </p>
    </div>
  ),

  "instagram-facebook-ads-cost-in-india": (
    <div className="blog-content">
      <p className="lead">
        Instagram and Facebook ads in India cost whatever daily or total budget you set. There is no fixed rate card, because prices
        come from a live auction. Meta suggests starting with at least $5 for your budget and running the ad for more than six days.
        GST is charged on top, and an agency fee is separate.
      </p>
      <h2>What decides Meta ads cost in India?</h2>
      <ul>
        <li><strong>Goal.</strong> Showing a reel to people costs less per person than getting a purchase or a filled form.</li>
        <li><strong>Audience.</strong> A very small area or a popular audience usually costs more.</li>
        <li><strong>Season.</strong> Many brands advertise around Diwali and big sales, so prices move up.</li>
        <li><strong>The ad itself.</strong> A clear first second and a real product shot do more than a bigger budget.</li>
      </ul>
      <p>
        Meta explains how budgets and limits work in{" "}
        <Source href="https://www.facebook.com/business/help/201828586525529">how much it costs to advertise</Source>, and its starting advice is on the{" "}
        <Source href="https://www.facebook.com/business/ads/pricing">Meta ads pricing page</Source>.
      </p>
      <h2>Instagram ads cost per day: a simple plan</h2>
      <Table
        head={["Daily budget", "7 days", "30 days", "Use it for"]}
        rows={[
          ["₹500", "₹3,500", "₹15,000", "Testing two ads in one area"],
          ["₹1,000", "₹7,000", "₹30,000", "Regular WhatsApp enquiries for one offer"],
          ["₹2,000", "₹14,000", "₹60,000", "Two offers, or an event with a fixed date"],
        ]}
      />
      <p>
        These are budgets before tax, not promised results. Meta says ad purchases in India are subject to{" "}
        <Source href="https://www.facebook.com/business/help/1273346946097087">GST and tax deducted at source (TDS)</Source>, so ask your accountant how it applies to you.
      </p>
      <h2>Boost post or Ads Manager?</h2>
      <p>
        Boosting is quick and fine for extra views on a reel that already does well. Use Ads Manager when you want enquiries, because it
        gives you more control over the goal, the audience, the area and the tracking.
      </p>
      <h2>A real example from Pune</h2>
      <p>
        For House of Bunkar, a Banarasi saree boutique, we ran ads for a PULA Bazaar stall in Pune. They reached 124,600 people with
        161,100 impressions. That is reach, not sales: it shows how many people saw the stall details before the event. The{" "}
        <Link href="/portfolio/house-of-bunkar-digital-marketing-case-study/">case study</Link> has the details.
      </p>
      <h2>How to avoid wasting the first month</h2>
      <ol>
        <li>Advertise one offer, not your whole catalogue.</li>
        <li>Make two or three different ads and let them run for at least a week.</li>
        <li>Reply to messages fast. A late reply wastes the money you paid for it.</li>
        <li>Write down where each customer came from, so you can compare cost per customer.</li>
      </ol>
      <p>
        We plan, make and manage these campaigns as part of our <Link href="/services/meta-ads/">Meta Ads service in Pune</Link>.
      </p>
    </div>
  ),

  "how-to-get-your-business-on-chatgpt": (
    <div className="blog-content">
      <p className="lead">
        To get your business on ChatGPT, claim it in ChatGPT Business Hub, allow OAI-SearchBot in your website&apos;s robots.txt, and
        publish pages that clearly say what you do, where and for how much. Nobody can guarantee a recommendation: OpenAI says claiming
        a business does not control what ChatGPT suggests.
      </p>
      <h2>Step 1: Claim your business in ChatGPT Business Hub</h2>
      <ol>
        <li>Sign in to ChatGPT on the web and open <Source href="https://chatgpt.com/business-hub/">Business Hub</Source>.</li>
        <li>Search for your business by the name customers know.</li>
        <li>Check that the website and address match, then claim it. If it is missing, use the option to create it when offered.</li>
        <li>Verify with a method shown for your listing, such as phone, business email or website domain.</li>
        <li>Fill in your details and keep them current.</li>
      </ol>
      <p>
        The available methods depend on your business and location. OpenAI lists the rules in{" "}
        <Source href="https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt">Setting up your business on ChatGPT</Source>.
      </p>
      <h2>Step 2: Let ChatGPT search read your website</h2>
      <p>OpenAI uses separate crawlers, and each has its own setting in robots.txt.</p>
      <Table
        head={["Crawler", "What it does", "If you block it"]}
        rows={[
          ["OAI-SearchBot", "Finds websites for ChatGPT search", "Your site is not shown in ChatGPT search answers"],
          ["GPTBot", "Collects content that may train models", "Does not remove you from ChatGPT search"],
          ["ChatGPT-User", "Opens a page when a person asks for it", "Used for user requests, not for crawling the web"],
        ]}
      />
      <p>
        Source: <Source href="https://developers.openai.com/api/docs/bots">OpenAI crawler documentation</Source>. Also check that your
        hosting or firewall is not blocking these visits.
      </p>
      <h2>Step 3: Write pages that answer real questions</h2>
      <p>An assistant can only quote what your page says. Give it something clear:</p>
      <ul>
        <li>One page for each service, with the answer in the first paragraph.</li>
        <li>Prices or a price range, areas served and how long the work takes.</li>
        <li>Your own examples, photos and results with dates.</li>
        <li>The author&apos;s name and the date of the last update.</li>
      </ul>
      <h2>Step 4: Keep the same facts everywhere</h2>
      <p>
        Use one business name, address and phone number on your website, Google Business Profile, social pages and directories. When these
        disagree, it is harder for any system to be sure it is the same business. Ask happy customers for honest reviews too.
      </p>
      <h2>Does this also work for Google AI Overviews and AI Mode?</h2>
      <p>
        Mostly, yes. Google says normal SEO is still the base: a page must be indexed and allowed to appear in Search before it can be used
        in AI features. See <Source href="https://developers.google.com/search/docs/appearance/ai-features">Google&apos;s guide to AI features</Source>.
        Our longer <Link href="/blog/ai-search-optimization-2026-seo-aeo-geo-guide/">SEO, AEO and GEO guide</Link> covers the technical side.
      </p>
      <h2>How do I know if it is working?</h2>
      <ul>
        <li>Look for visits from chatgpt.com in Google Analytics.</li>
        <li>Check mentions and website clicks in Business Hub insights, if your profile shows them.</li>
        <li>Ask the same ten customer questions every month and note who is named. Answers change from person to person, so look at the trend.</li>
      </ul>
      <p>
        Need help with the website part? Our <Link href="/services/seo/">SEO service in Pune</Link> includes crawler access, schema and answer-first pages.
      </p>
    </div>
  ),

  "website-not-showing-on-google": (
    <div className="blog-content">
      <p className="lead">
        A website usually does not show on Google because it is new and not indexed yet, because a noindex tag or robots.txt rule is
        blocking it, or because it is indexed but ranks too low to notice. Search for site:yourdomain.com first: if pages appear, you
        have a ranking problem, not an indexing problem.
      </p>
      <h2>Check 1: Is the website indexed at all?</h2>
      <p>
        Type <code>site:yourdomain.com</code> in Google. Then open Google Search Console and use URL Inspection on your main page. It tells you
        whether the page is on Google and the reason if it is not.
      </p>
      <Table
        head={["What you see", "What it means", "What to do"]}
        rows={[
          ["No pages at all", "Not indexed, or blocked", "Go to checks 2 and 3"],
          ["Only the homepage", "Other pages are not linked or not found", "Add menu links and submit a sitemap"],
          ["Pages appear, but not for your service", "Indexed, ranking low", "Go to check 4"],
          ["Appears only for your business name", "Google knows you, not your services", "Create one clear page for each service"],
        ]}
      />
      <h2>Check 2: How new is the site?</h2>
      <p>
        Google says crawling and indexing a new page typically takes anywhere from a day or two to a few weeks. Submit your sitemap in Search Console
        and wait at least a week before you assume something is wrong. Source:{" "}
        <Source href="https://support.google.com/webmasters/answer/7474347?hl=en">Why is my page missing from Google Search?</Source>
      </p>
      <h2>Check 3: Is something blocking Google?</h2>
      <ul>
        <li><strong>noindex tag:</strong> often left on by mistake after a redesign. In WordPress, look at Settings, then Reading, then search engine visibility.</li>
        <li><strong>robots.txt:</strong> open yourdomain.com/robots.txt. A line that says <code>Disallow: /</code> blocks the whole site.</li>
        <li><strong>Coming-soon or login screen:</strong> Google sees only that screen, not your pages.</li>
        <li><strong>Wrong canonical tag:</strong> the page tells Google that another address is the real one.</li>
      </ul>
      <h2>Check 4: Why is my website not ranking on Google?</h2>
      <p>If the page is indexed, look at it as a customer would:</p>
      <ul>
        <li>Does the title say the service and the place?</li>
        <li>Does the page answer the question better than the first five results?</li>
        <li>Do other pages on your site link to it?</li>
        <li>Does it load fast and work on a phone?</li>
      </ul>
      <p>Our <Link href="/blog/technical-seo-audit-checklist/">technical SEO audit checklist</Link> covers each of these in detail.</p>
      <h2>What should I do today?</h2>
      <ol>
        <li>Verify the site in Google Search Console.</li>
        <li>Submit the sitemap.</li>
        <li>Inspect your five most important pages and fix the reason shown.</li>
        <li>Request indexing once after each fix. Asking again and again does not speed it up.</li>
      </ol>
      <p>
        If you are still stuck, send us the address through the <Link href="/audit/">free growth audit</Link> and we will tell you which of these it is.
      </p>
    </div>
  ),

  "google-business-profile-not-showing-on-maps": (
    <div className="blog-content">
      <p className="lead">
        A Google Business Profile usually does not show on Maps because it is not verified, it is suspended, a duplicate exists, or the
        searcher is too far away. Open your profile while signed in and look for a verification or suspension notice first. If it is
        verified and live, you have a local ranking problem, which you can improve.
      </p>
      <h2>Find your problem</h2>
      <Table
        head={["What happens", "Likely reason", "Fix"]}
        rows={[
          ["It does not appear even when you search the exact name", "Not verified, suspended or very new", "Finish verification, or read the suspension notice"],
          ["It appears by name, but not for your service", "Weak relevance or strong competitors", "Improve the category, services and reviews"],
          ["You see it, customers far away do not", "Distance", "Normal. Serve those areas with website pages and ads"],
          ["Two listings appear", "Duplicate", "Keep the verified one and report the other"],
          ["Phone number or reviews are missing", "Edit under review, or a policy filter", "Check the notice on the profile and wait for the review"],
        ]}
      />
      <h2>How does Google decide who appears on the map?</h2>
      <p>
        Google names three main factors in <Source href="https://support.google.com/business/answer/7091?hl=en">its local ranking guide</Source>:
      </p>
      <ul>
        <li><strong>Relevance:</strong> how well the profile matches the search.</li>
        <li><strong>Distance:</strong> how far the business is from the person searching.</li>
        <li><strong>Prominence:</strong> how well known the business is, including links and reviews.</li>
      </ul>
      <p>You cannot change distance. You can work on the other two every week.</p>
      <h2>How to get your profile to show more often</h2>
      <ol>
        <li>Choose the most exact main category. &quot;Saree shop&quot; is better than &quot;Shop&quot;.</li>
        <li>Add every service, your opening hours and special hours for holidays.</li>
        <li>Use your real business name only. Adding keywords to the name can lead to suspension.</li>
        <li>Upload new photos of your shop, team and work.</li>
        <li>Ask each happy customer for an honest review, and reply to all of them.</li>
        <li>Link the profile to a page that mentions the same address and phone number.</li>
      </ol>
      <h2>What if my shop is at home or I visit customers?</h2>
      <p>
        You can set a service area and hide the address. Do not create extra profiles for suburbs where you have no staff or office. A page on
        your website for each real service area is the safe way to cover them.
      </p>
      <p>
        More ideas are in our <Link href="/blog/local-seo-pune/">local SEO guide for Pune</Link>. If you want us to handle it, see{" "}
        <Link href="/services/local-seo/">local SEO services</Link>.
      </p>
    </div>
  ),

  "how-to-choose-digital-marketing-agency-in-pune": (
    <div className="blog-content">
      <p className="lead">
        Choose a digital marketing agency in Pune by checking five things: real work you can open yourself, a written monthly scope, accounts
        in your name, clear reporting on enquiries, and no ranking guarantee. Speak to the person who will do the work, and start with a
        short, defined project before a long contract.
      </p>
      <h2>The 5-point check</h2>
      <Table
        head={["Check", "Good sign", "Walk away if"]}
        rows={[
          ["Proof", "Live websites, campaigns and clients you can look up", "Only logos and screenshots without names"],
          ["Scope", "A written list of work for each month", "\"We will do everything\""],
          ["Ownership", "Domain, ad account and analytics are yours", "The agency keeps the logins"],
          ["Reporting", "Enquiries and cost per enquiry", "Only likes, impressions and reach"],
          ["Promises", "Honest ranges and reasons", "Guaranteed first place on Google"],
        ]}
      />
      <p>
        The last one is important. Google itself says that no one can guarantee a #1 ranking, in{" "}
        <Source href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo">its advice on hiring an SEO</Source>.
      </p>
      <h2>Questions to ask in the first call</h2>
      <ol>
        <li>Which three things would you fix first on my website, and why?</li>
        <li>Who will work on my account, and how often will we talk?</li>
        <li>Can I see a result from a business of my size?</li>
        <li>What do you need from me every month?</li>
        <li>What will you stop doing if it does not work?</li>
      </ol>
      <h2>Agency, freelancer or in-house?</h2>
      <Table
        head={["Option", "Suits you when", "Watch out for"]}
        rows={[
          ["Freelancer", "You need one skill, such as ads or design", "Work stops if they are unavailable"],
          ["Small agency", "You need website, SEO and ads to work together", "Ask who does the work and what is outsourced"],
          ["In-house person", "Marketing is a daily job and you can guide them", "One person rarely covers every skill"],
        ]}
      />
      <h2>Where does Growthik Media fit?</h2>
      <p>
        We are a small agency in Warje, Pune. We build websites and run SEO, Google Ads, Meta Ads and social media for small and growing
        businesses. We are a poor fit if you need a large team on site or a guaranteed ranking. You can check our{" "}
        <Link href="/portfolio/">work</Link>, our <Link href="/blog/digital-marketing-cost-in-pune/">published prices</Link> and{" "}
        <Link href="/about/">who runs the company</Link> before you call.
      </p>
      <h2>How to compare two proposals fairly</h2>
      <p>
        Put both in one table: work per month, fee, ad budget, contract length, notice period and who owns the accounts. The cheaper one is often
        missing something, such as content or tracking. Ask both to price the same list.
      </p>
    </div>
  ),

  "how-to-sell-sarees-on-instagram": (
    <div className="blog-content">
      <p className="lead">
        To sell sarees on Instagram, post short reels that show the drape, border and pallu in daylight, write the price or price range and the
        way to order, and move buyers to WhatsApp quickly. Post regularly, answer the same questions in saved highlights, and use
        ads only for reels that already get messages.
      </p>
      <h2>Set up the page so a buyer can order</h2>
      <p>A good saree business Instagram bio answers four things: what you sell, where you are, how to order and whether you ship.</p>
      <blockquote>Banarasi and cotton sarees | Kothrud, Pune | Ships across India | Order on WhatsApp (link below)</blockquote>
      <ul>
        <li>Put the word &quot;saree&quot; and your city in the name field, because people search for them.</li>
        <li>Use one link that opens WhatsApp with a ready message.</li>
        <li>Save highlights for price range, delivery, returns, customer photos and shop address.</li>
      </ul>
      <h2>7 reel ideas for boutiques and saree shops</h2>
      <ol>
        <li>One saree, three parts: border, pallu, blouse piece.</li>
        <li>How to shop with us: visit, video call or WhatsApp.</li>
        <li>New arrivals hung in a row, filmed in one slow walk.</li>
        <li>Same saree, two ways to drape it.</li>
        <li>How to tell this weave from a printed copy.</li>
        <li>Packing a customer&apos;s order.</li>
        <li>Exhibition stall: number, dates, place and time on the first screen.</li>
      </ol>
      <p>
        We use several of these for House of Bunkar, a Banarasi saree and suit boutique in Pune. You can see the exhibition campaign in the{" "}
        <Link href="/portfolio/house-of-bunkar-digital-marketing-case-study/">PULA Bazaar case study</Link>.
      </p>
      <h2>How to film sarees on a phone</h2>
      <ul>
        <li>Stand near a window in the morning. Mixed yellow and white light changes the colour.</li>
        <li>Show the real colour first, without a filter. It saves returns.</li>
        <li>Move the fabric, not only the camera, so people can see the fall.</li>
        <li>Put the key words on screen, because many people watch without sound.</li>
      </ul>
      <h2>What should the caption say?</h2>
      <p>Fabric, weave, colour, what is included, price, delivery time and how to order. Add a few exact hashtags such as the weave and the city. Thirty general hashtags do not help a buyer find you.</p>
      <h2>When should you start ads?</h2>
      <p>
        When a reel already brings messages without money. Show it to people near your shop, or in cities you ship to, and send them to WhatsApp.
        Our guide to <Link href="/blog/instagram-facebook-ads-cost-in-india/">Instagram ads cost in India</Link> helps you pick a first budget.
      </p>
      <p>
        If you would like to shoot and leave the editing, posts and ads to us, see{" "}
        <Link href="/services/social-media-marketing/">social media marketing in Pune</Link>.
      </p>
    </div>
  ),
};

export const GUIDE_FAQS: Record<string, FAQ[]> = {
  "digital-marketing-cost-in-pune": [
    { question: "How much does digital marketing cost in Pune per month?", answer: "At Growthik Media, packages start from ₹25,000 per month, and SEO on its own is typically ₹15,000 to ₹50,000 per month. Ad budget paid to Google or Meta is separate." },
    { question: "What are SEO charges per month?", answer: "Our SEO retainers are typically ₹15,000 to ₹50,000 per month. The figure depends on competition, the number of pages and how much content or link work is needed." },
    { question: "Is the ad budget part of the agency fee?", answer: "No. The agency fee pays for the work. The ad budget is paid to Google or Meta and is charged with GST in India." },
    { question: "Can I start with a smaller budget?", answer: "Yes. Start with one channel or a one-time job, such as fixing the website and Google Business Profile, and add more when enquiries justify it." },
  ],
  "google-ads-cost-in-india": [
    { question: "What is the minimum budget for Google Ads in India?", answer: "You choose your own average daily budget. What matters is whether it buys enough clicks to learn from, so check the estimated click price for your keywords in Keyword Planner first." },
    { question: "How much does ₹500 per day cost in a month on Google Ads?", answer: "Google can charge up to 30.4 times the daily budget, which is ₹15,200. With 18% GST it comes to ₹17,936." },
    { question: "Is GST charged on Google Ads in India?", answer: "Yes. Google's help page says purchases in India are charged 18% GST. Add your GST details to the account and ask your accountant about input credit." },
    { question: "Can Google spend more than my daily budget?", answer: "On one day it can spend up to twice the average daily budget. Over the billing month you are not charged more than 30.4 times that budget." },
  ],
  "instagram-facebook-ads-cost-in-india": [
    { question: "How much do Instagram ads cost per day in India?", answer: "You decide the daily budget. Meta suggests starting with at least $5 and running for more than six days. Many small tests are planned around ₹500 a day before tax." },
    { question: "Is GST added to Meta ads in India?", answer: "Yes. Meta says ad purchases in India are subject to GST and tax deducted at source. Ask your accountant how both apply to your business." },
    { question: "Is boosting a post enough?", answer: "It is enough for more views on a post that already works. For enquiries or sales, Ads Manager gives better control over the goal, audience and tracking." },
    { question: "Are Instagram ads cheaper than Google Ads?", answer: "A view or click is often cheaper, but the person was not searching for you. Compare the cost of one customer on each, not the cost of one click." },
  ],
  "how-to-get-your-business-on-chatgpt": [
    { question: "Can I list my business on ChatGPT for free?", answer: "You can claim an eligible business in ChatGPT Business Hub without an Ads account or an Enterprise agreement. Eligibility depends on the business type, location and verification methods available." },
    { question: "Does claiming my business make ChatGPT recommend it?", answer: "No. OpenAI says claiming lets you manage your information but does not guarantee more visibility or control what ChatGPT recommends." },
    { question: "Which crawler must I allow for ChatGPT search?", answer: "OAI-SearchBot. OpenAI says sites that opt out of it will not be shown in ChatGPT search answers, although they can still appear as navigational links." },
    { question: "Can I pay to be recommended in ChatGPT answers?", answer: "No. OpenAI says advertising does not influence ChatGPT's independent answers. Be careful with anyone who sells a guaranteed mention." },
  ],
  "website-not-showing-on-google": [
    { question: "How long does a new website take to show on Google?", answer: "Google says it is typically anywhere from a day or two to a few weeks, depending on many factors. Submit a sitemap in Search Console and wait at least a week before looking for a fault." },
    { question: "How do I check if my website is on Google?", answer: "Search for site:yourdomain.com. Then use URL Inspection in Google Search Console for the exact status of one page." },
    { question: "Why does my website show only when I search its name?", answer: "Google has indexed it but does not see it as a strong answer for your services. Create one clear page for each service and place, and link to it from other pages." },
    { question: "Do I have to pay Google to appear in search?", answer: "No. Normal search results are free. Google Ads places are paid and do not improve normal rankings." },
  ],
  "google-business-profile-not-showing-on-maps": [
    { question: "Why is my business not showing up on Google Maps?", answer: "The usual reasons are missing verification, suspension, a duplicate listing or distance from the person searching. Check the notices on your profile first." },
    { question: "How can I improve my local ranking on Google?", answer: "Complete every detail, choose an exact category, collect honest reviews and link the profile to a page with the same address. Google ranks local results mainly on relevance, distance and prominence." },
    { question: "Can I add keywords to my business name on Google?", answer: "No. Use the real name you trade under. Extra keywords break the guidelines and can lead to suspension." },
    { question: "Can I pay Google for a better place on the map?", answer: "You cannot buy a higher normal local ranking. You can run ads that appear in local results, and those are marked as ads." },
  ],
  "how-to-choose-digital-marketing-agency-in-pune": [
    { question: "Which is the best digital marketing agency in Pune?", answer: "There is no single best one for everybody. Shortlist three, check live work, scope, account ownership, reporting and promises, then choose the one that fits your size and goal." },
    { question: "Can an agency guarantee first place on Google?", answer: "No. Google says that no one can guarantee a #1 ranking. Treat a guarantee as a warning sign." },
    { question: "Who should own the ad account and website?", answer: "You should. Keep the domain, hosting, analytics and ad accounts in your name and give the agency access." },
    { question: "How long should the first contract be?", answer: "Start with a short, clearly defined project or a period with a simple notice clause. Extend it when you have seen how the team works." },
  ],
  "how-to-sell-sarees-on-instagram": [
    { question: "How do I start a saree business on Instagram?", answer: "Open a business profile, write what you sell, your city and how to order, add a WhatsApp link, save highlights for price and delivery, and post your first nine reels or photos before you ask people to follow." },
    { question: "How often should a boutique post reels?", answer: "Pick a number you can keep up, such as three a week. A steady plan is more useful than ten reels in one week and none in the next." },
    { question: "Should I show the price of sarees?", answer: "Yes, or at least a range. It answers the most common question and saves time for you and the buyer." },
    { question: "Can I run a saree business from home?", answer: "Yes. Show your products clearly, offer video calls or WhatsApp orders and explain delivery and returns in your highlights." },
  ],
};
