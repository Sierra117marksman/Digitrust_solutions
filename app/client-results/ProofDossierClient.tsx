"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { PAYMENT_RECEIPTS, type PaymentReceipt } from "@/content/payment-receipts";

type ProofTab = "all" | "payments" | "dashboards" | "videos";

// Feature visibility toggles — keeps sections and assets in codebase without rendering on the live site
const SHOW_FOUNDER_VIDEO = false;
const SHOW_VIDEO_WALKTHROUGHS = false;
const SHOW_PAYMENT_RECEIPTS = false;

type ActiveModalItem =
  | { type: "dashboard"; item: ScreenshotCaseStudy }
  | { type: "payment"; item: PaymentReceipt }
  | null;

interface CampaignItem {
  id: string;
  name: string;
  emoji: string;
  industry: string;
  videoSrc: string;
  posterSrc: string;
  duration: string;
  accountName: string;
  opportunityScore?: number;
  deliveryStatus: string;
  campaigns: string[];
  campaignNote: string;
  whatsappMessage: string;
}

interface ScreenshotCaseStudy {
  id: string;
  industry: string;
  title: string;
  emoji: string;
  badge: string;
  imageSrc: string;
  totalLeads: string;
  costPerLead: string;
  leadsConverted: string;
  conversionRate: string;
  accountShown: string;
  campaignShown: string;
  whatsappMessage: string;
}

const CAMPAIGNS: CampaignItem[] = [
  {
    id: "ayurved",
    name: "Ayurvedic Healthcare",
    emoji: "🌿",
    industry: "Health & Ayurveda",
    videoSrc: "/videos/proof/ayurved-wellness.mp4",
    posterSrc: "/videos/proof/poster-ayurved.jpg",
    duration: "23s Recording",
    accountName: "Digitrust Client Account (9509...)",
    opportunityScore: 89,
    deliveryStatus: "Active Delivery",
    campaigns: [
      "Digitrust || Healthcare Campaign",
      "Digitrust || Leads Campaign"
    ],
    campaignNote: "3 active campaigns in delivery",
    whatsappMessage: "Hi Digitrust Solutions, I watched your Ayurvedic Healthcare Meta Ads walkthrough. Let's discuss marketing for my business."
  },
  {
    id: "furniture",
    name: "Furniture & Home Decor",
    emoji: "🛋️",
    industry: "Luxury Furniture",
    videoSrc: "/videos/proof/furniture-shop.mp4",
    posterSrc: "/videos/proof/poster-furniture.jpg",
    duration: "26s Recording",
    accountName: "Digitrust Client Account (Furniture)",
    opportunityScore: 100,
    deliveryStatus: "Messaging Leads",
    campaigns: [
      "Digitrust || Store Leads Campaign",
      "Digitrust || Leads campaign"
    ],
    campaignNote: "Results from 2 active campaigns",
    whatsappMessage: "Hi Digitrust Solutions, I watched your Furniture campaign walkthrough. Let's discuss lead generation for my business."
  },
  {
    id: "realestate",
    name: "Real Estate Properties",
    emoji: "🏢",
    industry: "Property & Construction",
    videoSrc: "/videos/proof/real-estate.mp4",
    posterSrc: "/videos/proof/poster-realestate.jpg",
    duration: "20s Recording",
    accountName: "Digitrust Client Account (Real Estate)",
    opportunityScore: 97,
    deliveryStatus: "Buyer Conversations",
    campaigns: [
      "Digitrust || Property Leads - Copy",
      "Digitrust || Buyer Leads"
    ],
    campaignNote: "Results from 4 campaigns",
    whatsappMessage: "Hi Digitrust Solutions, I saw your Real Estate campaign walkthrough. Can we talk about buyer lead generation?"
  },
  {
    id: "academy",
    name: "Creative Media Academy",
    emoji: "🎓",
    industry: "Education & Training",
    videoSrc: "/videos/proof/marketing-academy.mp4",
    posterSrc: "/videos/proof/poster-academy.jpg",
    duration: "25s Recording",
    accountName: "Digitrust Client Account (Education)",
    deliveryStatus: "Student Portfolios",
    campaigns: [
      "Digitrust || Student Creative Portfolios",
      "Digitrust || Workshop Admissions"
    ],
    campaignNote: "Admission & course lead pipelines",
    whatsappMessage: "Hi Digitrust Solutions, I saw your Education & Academy walkthrough. Want to discuss student intake lead campaigns."
  },
  {
    id: "textile",
    name: "Textile & Garment Manufacturing",
    emoji: "🧵",
    industry: "B2B Apparel & Textiles",
    videoSrc: "/videos/proof/textile-manufacturing.mp4",
    posterSrc: "/videos/proof/poster-textile.jpg",
    duration: "17s Recording",
    accountName: "Digitrust Client Account (Textiles)",
    opportunityScore: 100,
    deliveryStatus: "Wholesale Inquiries",
    campaigns: [
      "Digitrust || Messaging Conversations",
      "Digitrust || Wholesale Inquiries"
    ],
    campaignNote: "15 messaging inquiries @ ₹5.65 CPL",
    whatsappMessage: "Hi Digitrust Solutions, I watched your Textile & Manufacturing campaign walkthrough (₹5.65 cost/lead). Let's discuss wholesale lead generation for my business."
  },
  {
    id: "wellness-scaling",
    name: "Natural Health & Wellness",
    emoji: "🌱",
    industry: "Ayurveda & D2C Health",
    videoSrc: "/videos/proof/wellness-campaigns.mp4",
    posterSrc: "/videos/proof/poster-wellness.jpg",
    duration: "21s Recording",
    accountName: "Digitrust Client Account (Wellness)",
    opportunityScore: 100,
    deliveryStatus: "Multi-City Inquiries",
    campaigns: [
      "Digitrust || Multi-City Targeting",
      "Digitrust || Leads Scaling"
    ],
    campaignNote: "213+ inquiries across 5 active ad sets",
    whatsappMessage: "Hi Digitrust Solutions, I saw your Natural Health & Wellness campaign walkthrough with 213+ inquiries. Let's discuss scaling leads for my brand."
  }
];

const SCREENSHOT_CASE_STUDIES: ScreenshotCaseStudy[] = [
  {
    id: "dental-clinic",
    industry: "Dental Clinic",
    title: "Clinic Patient Inbound Appointment Calls",
    emoji: "🦷",
    badge: "Healthcare & Clinic",
    imageSrc: "/images/proof/dental-clinic.png",
    totalLeads: "57 Calls",
    costPerLead: "₹8.00 / call",
    leadsConverted: "6 Appointments",
    conversionRate: "~11%",
    accountShown: "Digitrust Client Account (10996...) • Score: 100",
    campaignShown: "Digitrust || Inbound Patient Calls",
    whatsappMessage: "Hi Digitrust Solutions, I saw your Dental Clinic campaign results (57 appointment calls, ₹8 cost/call, 11% conversion). Let's discuss clinic patient bookings."
  },
  {
    id: "roofing-b2b",
    industry: "ROOFING BUSINESS",
    title: "Commercial & Industrial Roofing Leads",
    emoji: "🏗️",
    badge: "B2B Lead Generation",
    imageSrc: "/images/proof/roofing-b2b.png",
    totalLeads: "74 Leads",
    costPerLead: "₹6.00",
    leadsConverted: "7 Clients",
    conversionRate: "9.4%",
    accountShown: "Digitrust Account (13869...) • Score: 83",
    campaignShown: "Digitrust || Awareness Campaign",
    whatsappMessage: "Hi Digitrust Solutions, I saw your ROOFING BUSINESS case study (74 leads, ₹6 CPL, 9.4% conversion). Let's discuss B2B commercial leads for my business."
  },
  {
    id: "furniture-business",
    industry: "Furniture Shop",
    title: "High-Ticket Furniture Store Inquiries",
    emoji: "🛋️",
    badge: "Retail & Showroom",
    imageSrc: "/images/proof/furniture-business.png",
    totalLeads: "55 Leads",
    costPerLead: "₹18.49",
    leadsConverted: "5 Buyers",
    conversionRate: "11%",
    accountShown: "Digitrust Client Account (Furniture)",
    campaignShown: "Digitrust || Showroom Leads",
    whatsappMessage: "Hi Digitrust Solutions, I saw your Furniture Shop case study (55 leads, ₹18.49 CPL, 11% conversion). Let's discuss lead generation for my store."
  },
  {
    id: "coaching-institute",
    industry: "Digital Academy",
    title: "Digital Marketing Academy Student Admissions",
    emoji: "📚",
    badge: "Education & Academy",
    imageSrc: "/images/proof/coaching-institute.png",
    totalLeads: "34 Leads",
    costPerLead: "₹53.00",
    leadsConverted: "4 Admissions",
    conversionRate: "~12%",
    accountShown: "Digitrust Client Account (Digital Academy)",
    campaignShown: "Digitrust || Admissions Campaign 1",
    whatsappMessage: "Hi Digitrust Solutions, I saw your Digital Academy campaign results (34 leads, ₹53 CPL, 12% conversion). Let's discuss student leads for my academy."
  },
  {
    id: "real-estate",
    industry: "Real Estate",
    title: "High-Ticket Property & Plot Buyer Leads",
    emoji: "🏢",
    badge: "Property & Construction",
    imageSrc: "/images/proof/real-estate-leads.png",
    totalLeads: "14 Leads",
    costPerLead: "₹65.00",
    leadsConverted: "1 Closed Buyer",
    conversionRate: "7%",
    accountShown: "Digitrust Client Account (Real Estate)",
    campaignShown: "Digitrust || Real Estate Leads",
    whatsappMessage: "Hi Digitrust Solutions, I saw your Real Estate campaign numbers (14 leads, ₹65 CPL, 7% conversion). Let's discuss high-ticket buyer leads."
  },
  {
    id: "led-light",
    industry: "Led light",
    title: "LED Lighting Manufacturer & Distributor Inquiries",
    emoji: "💡",
    badge: "Manufacturing & Retail",
    imageSrc: "/images/proof/led-light.png",
    totalLeads: "152 Inquiries",
    costPerLead: "₹14.68 avg",
    leadsConverted: "15+ Retailers",
    conversionRate: "~10%",
    accountShown: "Digitrust Client Account (LED Lighting) • Score: 100",
    campaignShown: "Digitrust || LED Lighting Leads 1 (76 leads @ ₹15.36)",
    whatsappMessage: "Hi Digitrust Solutions, I saw your Led light manufacturing campaign (152 inquiries, ₹14.68 avg CPL). Let's discuss distributor and retailer leads for my business."
  },
  {
    id: "ayurveda-wellness",
    industry: "Ayurveda (Wellness & Herbal)",
    title: "D2C Ayurvedic Remedies & Scaled Health Inquiries",
    emoji: "🌿",
    badge: "Healthcare & D2C",
    imageSrc: "/images/proof/ayurveda-wellness.png",
    totalLeads: "1,606 Leads",
    costPerLead: "₹12.90 avg",
    leadsConverted: "160+ Orders",
    conversionRate: "~10%",
    accountShown: "Digitrust Client Account (Ayurveda Wellness)",
    campaignShown: "Digitrust || Wellness Leads (918 leads @ ₹10.59)",
    whatsappMessage: "Hi Digitrust Solutions, I saw your Ayurveda D2C campaign results (1,606 leads at ₹12.90 CPL). Let's discuss scaling customer orders for my health brand."
  },
  {
    id: "ayurveda-consultation",
    industry: "Ayurveda (Clinic Consultations)",
    title: "Specialist Ayurvedic Clinic & Joint Care Bookings",
    emoji: "🩺",
    badge: "Clinic & Patient Consultations",
    imageSrc: "/images/proof/ayurveda-consultation.png",
    totalLeads: "24 Consultations",
    costPerLead: "₹49.70 avg",
    leadsConverted: "4 Bookings",
    conversionRate: "16.7%",
    accountShown: "Digitrust Client Account (Ayurveda Care)",
    campaignShown: "Digitrust || Herbal Joint Care Leads (16 chats @ ₹42.30)",
    whatsappMessage: "Hi Digitrust Solutions, I saw your Ayurveda Clinic campaign results (24 patient consultation leads). Let's discuss inbound bookings for my clinic."
  }
];

export function ProofDossierClient() {
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [activeTab, setActiveTab] = useState<ProofTab>("all");
  const [activeModalItem, setActiveModalItem] = useState<ActiveModalItem>(null);

  const handlePlay = (playingId: string) => {
    Object.entries(videoRefs.current).forEach(([id, videoEl]) => {
      if (id !== playingId && videoEl && !videoEl.paused) {
        videoEl.pause();
      }
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalItem(null);
      }
    };
    if (activeModalItem) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModalItem]);

  const waBaseUrl = "https://wa.me/919211734699";

  return (
    <div className="proof-dossier-wrapper">
      <div className="proof-dossier-card">
        
        {/* Header Strip */}
        <div className="proof-card-header">
          <div>
            <div className="proof-brand-mark">
              DIGITRUST <span>SOLUTIONS</span>
            </div>
            <p className="proof-brand-sub">Client Campaign Case Studies &amp; Verified Results</p>
          </div>
        </div>

        {/* Interactive Proof Tabs Filter */}
        {(SHOW_VIDEO_WALKTHROUGHS || SHOW_PAYMENT_RECEIPTS) && (
          <div className="proof-tabs-bar" role="tablist" aria-label="Proof category switcher">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "all"}
              className={`proof-tab-btn ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              <span>✨ All Proof</span>
              <span className="proof-tab-count">
                {SCREENSHOT_CASE_STUDIES.length +
                  (SHOW_PAYMENT_RECEIPTS ? PAYMENT_RECEIPTS.length : 0) +
                  (SHOW_VIDEO_WALKTHROUGHS ? CAMPAIGNS.length : 0)}
              </span>
            </button>
            {SHOW_PAYMENT_RECEIPTS && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "payments"}
                className={`proof-tab-btn ${activeTab === "payments" ? "active" : ""}`}
                onClick={() => setActiveTab("payments")}
              >
                <span>💳 Verified Client Payments</span>
                <span className="proof-tab-count">{PAYMENT_RECEIPTS.length}</span>
              </button>
            )}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "dashboards"}
              className={`proof-tab-btn ${activeTab === "dashboards" ? "active" : ""}`}
              onClick={() => setActiveTab("dashboards")}
            >
              <span>📊 Campaign Dashboards</span>
              <span className="proof-tab-count">{SCREENSHOT_CASE_STUDIES.length}</span>
            </button>
            {SHOW_VIDEO_WALKTHROUGHS && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "videos"}
                className={`proof-tab-btn ${activeTab === "videos" ? "active" : ""}`}
                onClick={() => setActiveTab("videos")}
              >
                <span>🎬 Video Walkthroughs</span>
                <span className="proof-tab-count">{CAMPAIGNS.length}</span>
              </button>
            )}
          </div>
        )}

        {/* Special Spotlight: Founder's Message */}
        {SHOW_FOUNDER_VIDEO && (activeTab === "all" || activeTab === "videos") && (
          <section id="founder-briefing" className="proof-founder-spotlight" aria-label="Founder Spotlight Briefing">
            <div className="proof-founder-spotlight-inner">
              
              {/* Left Column: Vertical Video Showcase */}
              <div className="proof-founder-video-col">
                <div className="proof-founder-video-frame">
                  <span className="proof-founder-video-tag">FOUNDER BRIEFING • 29s</span>
                  <video
                    ref={(el) => {
                      videoRefs.current["founder-spotlight"] = el;
                    }}
                    src="/videos/proof/founder-reel.mp4"
                    poster="/videos/proof/poster-founder.jpg"
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => handlePlay("founder-spotlight")}
                    className="proof-founder-video-element"
                    aria-label="Founder &amp; CEO explaining Meta Ads management and campaign optimization"
                  >
                    Your browser does not support HTML5 video playback.
                  </video>
                </div>
              </div>

              {/* Right Column: Narrative & Key Points */}
              <div className="proof-founder-copy-col">
                <div className="proof-founder-badge-row">
                  <span className="proof-founder-badge">⭐ FEATURED FOUNDER SPOTLIGHT</span>
                  <span className="proof-founder-role">FOUNDER &amp; CEO</span>
                </div>
                
                <h2 className="proof-founder-headline">
                  &ldquo;Pehle Kaam Aur Results Dekho, Fir Decide Karo.&rdquo;
                </h2>
                
                <p className="proof-founder-lead">
                  Hear directly from our Founder on how Digitrust Solutions optimizes campaigns for real customer inquiries, our dedicated <strong>₹5,000/month</strong> Meta Ads retainer, and our all-in-one <strong>₹8,000/month Growth Plan</strong> (Ads + SEO + GMB + Content).
                </p>

                <div className="proof-founder-points-grid">
                  <div className="proof-founder-point">
                    <span className="point-icon">🎯</span>
                    <div>
                      <strong>₹5,000 Meta Ads Retainer:</strong>
                      <span>Dedicated campaign setup, precise audience targeting, creative testing, and daily CPL optimization.</span>
                    </div>
                  </div>

                  <div className="proof-founder-point">
                    <span className="point-icon">🚀</span>
                    <div>
                      <strong>₹8,000 Complete Growth Plan:</strong>
                      <span>Everything in Meta Ads plus Local SEO, Google My Business (GMB) ranking, and custom content creation.</span>
                    </div>
                  </div>

                  <div className="proof-founder-point">
                    <span className="point-icon">💼</span>
                    <div>
                      <strong>Focus on Real Inquiries &amp; ROI:</strong>
                      <span>Campaigns built to generate qualified calls and WhatsApp leads, not empty vanity clicks.</span>
                    </div>
                  </div>
                </div>

                <div className="proof-founder-cta-group">
                  <a
                    href={`${waBaseUrl}?text=${encodeURIComponent("Hi Digitrust Solutions, I watched your Founder's video. Let's discuss campaign management and growth plans for my business.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proof-founder-wa-btn"
                    aria-label="Talk directly with our Founder on WhatsApp"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.777.82 2.791.82 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.586-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.764 0-3.421-.462-4.869-1.268l-7.131 1.868 1.898-6.945c-.908-1.516-1.428-3.29-1.428-5.187 0-5.514 4.486-10 10-10 5.514 0 10 4.486 10 10z"/>
                    </svg>
                    <span>Talk with Founder on WhatsApp →</span>
                  </a>

                  <a href="#campaign-vault" className="proof-founder-jump-link">
                    See 6 Client Video Results Below ↓
                  </a>
                </div>

              </div>

            </div>
          </section>
        )}

        {/* Section 0: Verified Client Payments */}
        {SHOW_PAYMENT_RECEIPTS && (activeTab === "all" || activeTab === "payments") && (
          <section id="verified-payments" className="proof-section-block" aria-label="Verified Client Payment Receipts">
            {activeTab === "all" && <div className="proof-section-divider" aria-hidden="true" />}
            
            <div className="proof-title-area">
              <h2 className="proof-main-title">Verified Client Payments</h2>
              <p className="proof-main-desc">
                Real UPI receipts and bank transfers from active clients. Names and phone numbers are hidden for client privacy; transaction amounts, dates, and chats are 100% genuine.
              </p>
            </div>

            {/* Trust Metrics Bar */}
            <div className="proof-payments-trust-bar">
              <div className="proof-trust-stat">
                <span className="proof-trust-icon">🛡️</span>
                <div>
                  <span className="proof-trust-val">6 Verified Payments</span>
                  <span className="proof-trust-label">UPI &amp; Bank Clearances</span>
                </div>
              </div>
              <div className="proof-trust-stat">
                <span className="proof-trust-icon">₹</span>
                <div>
                  <span className="proof-trust-val">₹999 – ₹5,000</span>
                  <span className="proof-trust-label">Trial Fees to Retainers</span>
                </div>
              </div>
              <div className="proof-trust-stat">
                <span className="proof-trust-icon">⚡</span>
                <div>
                  <span className="proof-trust-val">Instant Execution</span>
                  <span className="proof-trust-label">Work Starts Same Day</span>
                </div>
              </div>
              <div className="proof-trust-stat">
                <span className="proof-trust-icon">🔒</span>
                <div>
                  <span className="proof-trust-val">Privacy Protected</span>
                  <span className="proof-trust-label">Client Details Sanitized</span>
                </div>
              </div>
            </div>

            {/* 6 Receipt Cards Grid */}
            <div className="proof-payments-grid" role="region" aria-label="Verified Client Payment Receipts Grid">
              {PAYMENT_RECEIPTS.map((receipt) => {
                const receiptWaUrl = `${waBaseUrl}?text=${encodeURIComponent(receipt.whatsappMessage)}`;

                return (
                  <article key={receipt.id} className="proof-payment-card">
                    <div className="proof-payment-card-header">
                      <span className="proof-payment-badge">{receipt.badge}</span>
                      <span className="proof-payment-platform">{receipt.platform}</span>
                    </div>

                    <div className="proof-payment-amount-row">
                      <div className="proof-payment-amount">
                        <span>{receipt.amount}</span>
                        <span className="proof-verified-tick" title="Payment Verified &amp; Cleared">✓</span>
                      </div>
                      <span className="proof-payment-date">{receipt.date.split(",")[0]}</span>
                    </div>

                    <div className="proof-payment-client-meta">
                      <h3 className="proof-payment-title">{receipt.milestoneTitle}</h3>
                      <span className="proof-payment-client-type">{receipt.clientType} • {receipt.serviceCategory}</span>
                    </div>

                    {/* Authentic Chat Quote */}
                    <div className="proof-payment-chat-quote">
                      <span className="proof-chat-quote-text">{receipt.chatQuote}</span>
                      <span className="proof-chat-quote-note">{receipt.dialogueNote}</span>
                    </div>

                    {/* Click-to-Zoom Receipt Thumbnail */}
                    <div
                      className="proof-payment-thumb-wrap"
                      onClick={() => setActiveModalItem({ type: "payment", item: receipt })}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveModalItem({ type: "payment", item: receipt });
                        }
                      }}
                      aria-label={`Inspect verified ${receipt.amount} payment receipt for ${receipt.milestoneTitle}`}
                    >
                      <Image
                        src={receipt.imageSrc}
                        alt={`Verified ${receipt.amount} ${receipt.platform} receipt`}
                        width={750}
                        height={640}
                        className="proof-payment-thumb"
                      />
                      <span className="proof-payment-zoom-badge">🔍 Click to inspect receipt</span>
                    </div>

                    {/* WhatsApp Button */}
                    <div className="proof-case-footer">
                      <a
                        href={receiptWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="proof-card-wa-btn"
                        aria-label={`Inquire about ${receipt.milestoneTitle} on WhatsApp`}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.777.82 2.791.82 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.586-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.764 0-3.421-.462-4.869-1.268l-7.131 1.868 1.898-6.945c-.908-1.516-1.428-3.29-1.428-5.187 0-5.514 4.486-10 10-10 5.514 0 10 4.486 10 10z"/>
                        </svg>
                        <span>Inquire on WhatsApp →</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Section 1: Video Results Vault */}
        {SHOW_VIDEO_WALKTHROUGHS && (activeTab === "all" || activeTab === "videos") && (
          <div id="campaign-vault" className="proof-section-block">
            <div className="proof-title-area">
              <h1 className="proof-main-title">Meta Ads Manager Video Walkthroughs</h1>
              <p className="proof-main-desc">
                Unedited screen recordings inside active client Ads Manager accounts — real opportunity scores, campaign delivery structures, and incoming lead conversations.
              </p>
            </div>

            <div className="proof-video-grid" role="region" aria-label="Verified Video Proof Vault">
              {CAMPAIGNS.map((camp) => {
                const cardWaUrl = `${waBaseUrl}?text=${encodeURIComponent(camp.whatsappMessage)}`;

                return (
                  <article key={camp.id} className="proof-video-card">
                    
                    {/* Video Card Top Header */}
                    <div className="proof-video-card-top">
                      <div className="proof-card-top-row">
                        <span className="proof-card-emoji">{camp.emoji}</span>
                        <h2 className="proof-card-client-name">{camp.name}</h2>
                      </div>
                      <div className="proof-card-badge-row">
                        <span className="proof-card-industry">{camp.industry}</span>
                        {typeof camp.opportunityScore === "number" ? (
                          <span className="proof-chip proof-chip-score" title="Meta Ads Manager Opportunity Score">
                            Score: {camp.opportunityScore}
                          </span>
                        ) : (
                          <span className="proof-chip" title="Campaign Delivery Status">
                            {camp.deliveryStatus}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* 9:16 Vertical Video Player Box */}
                    <div className="proof-video-box">
                      <div className="proof-video-frame">
                        <video
                          ref={(el) => {
                            videoRefs.current[camp.id] = el;
                          }}
                          src={camp.videoSrc}
                          poster={camp.posterSrc}
                          controls
                          playsInline
                          preload="metadata"
                          onPlay={() => handlePlay(camp.id)}
                          className="proof-video-element"
                          aria-label={`${camp.name} Meta Ads Manager video walkthrough`}
                        >
                          Your browser does not support HTML5 video playback.
                        </video>
                      </div>
                      <div className="proof-video-meta">
                        <span><strong>FEED:</strong> Screen Capture</span>
                        <span>{camp.duration}</span>
                        <span className="proof-quality-badge">1080p HD</span>
                      </div>
                    </div>

                    {/* Video Evidence Summary */}
                    <div className="proof-video-card-body">
                      <div className="proof-card-account-line">
                        <span className="proof-sub-label">Account on Screen:</span>
                        <strong className="proof-account-name">{camp.accountName}</strong>
                      </div>

                      <div className="proof-card-campaigns-block">
                        <span className="proof-sub-label">Campaigns Shown:</span>
                        <div className="proof-campaign-chips">
                          {camp.campaigns.map((cName, idx) => (
                            <code key={idx} className="proof-campaign-pill">
                              {cName}
                            </code>
                          ))}
                        </div>
                        <span className="proof-campaign-note">({camp.campaignNote})</span>
                      </div>
                    </div>

                    {/* Individual Direct WhatsApp Action */}
                    <div className="proof-video-card-footer">
                      <a
                        href={cardWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="proof-card-wa-btn"
                        aria-label={`Discuss ${camp.name} results with Digitrust Solutions on WhatsApp`}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.777.82 2.791.82 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.586-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.764 0-3.421-.462-4.869-1.268l-7.131 1.868 1.898-6.945c-.908-1.516-1.428-3.29-1.428-5.187 0-5.514 4.486-10 10-10 5.514 0 10 4.486 10 10z"/>
                        </svg>
                        <span>Discuss on WhatsApp →</span>
                      </a>
                    </div>

                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Section 2: Verified Screenshots & Unit Economics */}
        {(activeTab === "all" || activeTab === "dashboards") && (
          <div className="proof-section-block proof-screenshots-section">
            {(SHOW_FOUNDER_VIDEO || SHOW_VIDEO_WALKTHROUGHS || SHOW_PAYMENT_RECEIPTS) && (
              <div className="proof-section-divider" aria-hidden="true" />
            )}
            
            <div className="proof-title-area">
              {SHOW_VIDEO_WALKTHROUGHS ? (
                <h2 className="proof-main-title">Campaign Dashboards Across 8 Industries</h2>
              ) : (
                <h1 className="proof-main-title">Campaign Dashboards Across 8 Industries</h1>
              )}
              <p className="proof-main-desc">
                Verified performance numbers from active accounts — lead volume, cost per lead (CPL), and confirmed customer conversions.
              </p>
            </div>

            <div className="proof-cases-grid" role="region" aria-label="Verified Client Case Studies">
              {SCREENSHOT_CASE_STUDIES.map((study) => {
                const studyWaUrl = `${waBaseUrl}?text=${encodeURIComponent(study.whatsappMessage)}`;

                return (
                  <article key={study.id} className="proof-case-card">
                    
                    {/* Case Card Top Header */}
                    <div className="proof-case-header">
                      <div className="proof-case-title-row">
                        <span className="proof-case-emoji">{study.emoji}</span>
                        <div>
                          <h3 className="proof-case-industry">{study.industry}</h3>
                          <p className="proof-case-subtitle">{study.title}</p>
                        </div>
                      </div>
                      <span className="proof-chip">{study.badge}</span>
                    </div>

                    {/* 4-Stat Metric Summary Matrix */}
                    <div className="proof-metrics-grid">
                      <div className="proof-metric-cell">
                        <span className="proof-metric-label">Total Leads</span>
                        <strong className="proof-metric-val">{study.totalLeads}</strong>
                      </div>
                      <div className="proof-metric-cell">
                        <span className="proof-metric-label">Avg. Cost / Lead</span>
                        <strong className="proof-metric-val proof-val-highlight">{study.costPerLead}</strong>
                      </div>
                      <div className="proof-metric-cell">
                        <span className="proof-metric-label">Converted</span>
                        <strong className="proof-metric-val">{study.leadsConverted}</strong>
                      </div>
                      <div className="proof-metric-cell">
                        <span className="proof-metric-label">Conversion Rate</span>
                        <strong className="proof-metric-val proof-val-success">{study.conversionRate}</strong>
                      </div>
                    </div>

                    {/* Dashboard Screenshot Preview with Lightbox trigger */}
                    <div 
                      className="proof-case-image-box"
                      onClick={() => setActiveModalItem({ type: "dashboard", item: study })}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveModalItem({ type: "dashboard", item: study });
                        }
                      }}
                      aria-label={`View full size Ads Manager dashboard screenshot for ${study.industry}`}
                    >
                      <Image
                        src={study.imageSrc}
                        alt={`${study.industry} Meta Ads Manager Dashboard`}
                        width={1000}
                        height={480}
                        className="proof-case-thumbnail"
                      />
                      <div className="proof-case-overlay">
                        <span className="proof-overlay-badge">🔍 Click to inspect full dashboard</span>
                      </div>
                    </div>

                    {/* Account & Campaign Info on Screen */}
                    <div className="proof-case-account-info">
                      <div className="proof-case-line">
                        <span className="proof-sub-label">Account on Screen:</span>
                        <code>{study.accountShown}</code>
                      </div>
                      <div className="proof-case-line">
                        <span className="proof-sub-label">Primary Campaign:</span>
                        <span className="proof-campaign-name">{study.campaignShown}</span>
                      </div>
                    </div>

                    {/* Individual WhatsApp Action */}
                    <div className="proof-case-footer">
                      <a
                        href={studyWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="proof-card-wa-btn"
                        aria-label={`Inquire about ${study.industry} marketing with Digitrust Solutions on WhatsApp`}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.777.82 2.791.82 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.586-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.764 0-3.421-.462-4.869-1.268l-7.131 1.868 1.898-6.945c-.908-1.516-1.428-3.29-1.428-5.187 0-5.514 4.486-10 10-10 5.514 0 10 4.486 10 10z"/>
                        </svg>
                        <span>Discuss {study.industry.split("—")[0].trim()} on WhatsApp →</span>
                      </a>
                    </div>

                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Section 3: Transparent Pricing & Growth Retainers */}
        <div className="proof-section-block proof-pricing-section">
          <div className="proof-section-divider" aria-hidden="true" />
          
          <div className="proof-title-area">
            <h2 className="proof-main-title">Simple, Transparent Pricing</h2>
            <p className="proof-main-desc">
              Predictable monthly retainers engineered for measurable business growth. Choose dedicated Meta Ads management or our complete all-in-one Growth Plan with SEO, Google My Business, and Content Creation.
            </p>
            {SHOW_FOUNDER_VIDEO && (
              <div className="proof-pricing-founder-callout">
                <span className="callout-icon">🎬</span>
                <span><strong>Watch Our Founder:</strong> <a href="#founder-briefing">Hear how our campaign optimization and growth retainers work in our Founder Reel ↑</a></span>
              </div>
            )}
          </div>

          {/* Pricing Cards Grid */}
          <div className="proof-pricing-plans-grid">
            
            {/* Plan 1: Monthly Campaign Management */}
            <div className="proof-plan-card proof-plan-monthly">
              <div className="proof-plan-badge proof-badge-monthly">META ADS RETAINER</div>
              <div className="proof-plan-header">
                <span className="proof-plan-tagline">Meta Ads Campaign Management</span>
                <div className="proof-plan-price-wrap">
                  <span className="proof-plan-currency">₹</span>
                  <span className="proof-plan-price">5,000</span>
                  <span className="proof-plan-period">/ month</span>
                </div>
                <p className="proof-plan-sub">Dedicated Meta ads management &amp; lead generation</p>
                <div className="proof-plan-callout proof-callout-monthly">
                  <span className="callout-icon">🎯</span>
                  <span><strong>Zero setup fees:</strong> Direct campaign architecture &amp; lead focus</span>
                </div>
              </div>

              <div className="proof-plan-features-list">
                <h4>What&apos;s Included in Meta Ads Management:</h4>
                <ul>
                  <li><span>✓</span> <strong>Full Campaign Setup:</strong> Objectives, ad set structure, placements &amp; launch config.</li>
                  <li><span>✓</span> <strong>Targeted Audience Strategy:</strong> Custom audiences, retargeting pools &amp; negative lists.</li>
                  <li><span>✓</span> <strong>Creative &amp; Copy Variations:</strong> Ongoing testing of hooks, angles, formats &amp; ad copy.</li>
                  <li><span>✓</span> <strong>Ongoing Scaling:</strong> Dynamic budget allocation, bidding control &amp; scaling.</li>
                  <li><span>✓</span> <strong>Lead Quality &amp; CPL Optimization:</strong> Focus on real customer inquiries &amp; WhatsApp chats.</li>
                  <li><span>✓</span> <strong>Dedicated WhatsApp Support:</strong> Direct communication with your campaign strategist.</li>
                </ul>
              </div>

              <div className="proof-plan-cta">
                <a
                  href={`${waBaseUrl}?text=${encodeURIComponent("Hi Digitrust Solutions, I want to discuss Monthly Meta Ads Campaign Management for ₹5,000/mo.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proof-plan-btn proof-plan-btn-monthly"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.777.82 2.791.82 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.586-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.764 0-3.421-.462-4.869-1.268l-7.131 1.868 1.898-6.945c-.908-1.516-1.428-3.29-1.428-5.187 0-5.514 4.486-10 10-10 5.514 0 10 4.486 10 10z"/>
                  </svg>
                  <span>Book Meta Ads Management (₹5,000/mo) →</span>
                </a>
              </div>
            </div>

            {/* Plan 2: Complete 8K Growth Plan */}
            <div className="proof-plan-card proof-plan-growth proof-plan-highlight">
              <div className="proof-plan-badge proof-badge-growth">MOST POPULAR • 8K GROWTH PLAN</div>
              <div className="proof-plan-header">
                <span className="proof-plan-tagline">Complete 8K Growth Plan</span>
                <div className="proof-plan-price-wrap">
                  <span className="proof-plan-currency">₹</span>
                  <span className="proof-plan-price">8,000</span>
                  <span className="proof-plan-period">/ month</span>
                </div>
                <p className="proof-plan-sub">Meta Ads + SEO + Google My Business + Content Creation</p>
                <div className="proof-plan-callout proof-callout-growth">
                  <span className="callout-icon">🚀</span>
                  <span><strong>Complete multi-channel suite</strong> for total local &amp; digital dominance</span>
                </div>
              </div>

              <div className="proof-plan-features-list">
                <h4>What&apos;s Included in the 8K Growth Plan:</h4>
                <ul>
                  <li><span>✓</span> <strong>Everything in Meta Ads:</strong> Complete campaign architecture, scaling &amp; CPL reduction.</li>
                  <li><span>✓</span> <strong>Google My Business (GMB):</strong> Setup, verification, local map pack ranking &amp; review system.</li>
                  <li><span>✓</span> <strong>Search Engine Optimization (SEO):</strong> High-intent local keywords, on-page SEO &amp; Google presence.</li>
                  <li><span>✓</span> <strong>Custom Content Creation:</strong> Branded ad graphics, social media posts, copy &amp; Reels direction.</li>
                  <li><span>✓</span> <strong>Multi-Channel Lead Tracking:</strong> Unified tracking across WhatsApp inquiries, calls &amp; ad forms.</li>
                  <li><span>✓</span> <strong>Priority Founder Support:</strong> Direct WhatsApp access &amp; scheduled weekly strategy reviews.</li>
                </ul>
              </div>

              <div className="proof-plan-cta">
                <a
                  href={`${waBaseUrl}?text=${encodeURIComponent("Hi Digitrust Solutions, I want to get started with the ₹8,000 Complete Growth Plan (Meta Ads + SEO + GMB + Content).")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proof-plan-btn proof-plan-btn-growth"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.777.82 2.791.82 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.586-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.764 0-3.421-.462-4.869-1.268l-7.131 1.868 1.898-6.945c-.908-1.516-1.428-3.29-1.428-5.187 0-5.514 4.486-10 10-10 5.514 0 10 4.486 10 10z"/>
                  </svg>
                  <span>Choose 8K Growth Plan (₹8,000/mo) →</span>
                </a>
              </div>
            </div>

          </div>

          {/* 3-Step Onboarding Process */}
          <div className="proof-trial-steps-box">
            <h3 className="proof-trial-steps-title">How We Onboard Your Business</h3>
            <div className="proof-trial-steps-grid">
              
              <div className="proof-trial-step">
                <div className="proof-step-badge">1</div>
                <div className="proof-step-body">
                  <h4>SELECT YOUR PLAN</h4>
                  <p>Choose the <strong>₹5,000 Meta Ads</strong> retainer or the complete <strong>₹8,000 Growth Plan</strong>.</p>
                </div>
              </div>

              <div className="proof-step-arrow" aria-hidden="true">→</div>

              <div className="proof-trial-step">
                <div className="proof-step-badge">2</div>
                <div className="proof-step-body">
                  <h4>AUDIT &amp; LAUNCH</h4>
                  <p>We review your audience, build high-converting creatives, and launch targeted campaigns.</p>
                </div>
              </div>

              <div className="proof-step-arrow" aria-hidden="true">→</div>

              <div className="proof-trial-step">
                <div className="proof-step-badge">3</div>
                <div className="proof-step-body">
                  <h4>OPTIMIZE &amp; SCALE</h4>
                  <p>Daily performance monitoring, CPL reduction, and multi-channel expansion toward positive ROI.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Transparent Disclaimers Box from the Flyer */}
          <div className="proof-scope-notes">
            <div className="proof-scope-note-item">
              <span className="scope-bullet">🎯</span>
              <p><strong>Ad spend is separate:</strong> We aim to improve campaign efficiency and attract relevant leads, but CPC, lead volume, and sales are not guaranteed.</p>
            </div>
            <div className="proof-scope-note-item">
              <span className="scope-bullet">📋</span>
              <p><strong>Budget &amp; Assets:</strong> Advertising budget paid to Meta is not included. Client provides business information, approvals, and required assets. Photo/video shoots, influencer fees, premium tools, and website work are excluded unless agreed separately.</p>
            </div>
          </div>

        </div>

        {/* Global Bottom Banner: Direct Consultation & Service Navigation */}
        <div className="proof-bottom-banner">
          <div className="proof-banner-content">
            <h3 className="proof-banner-title">Want to scale your brand with proven Meta Ads?</h3>
            <p className="proof-banner-desc">
              Send your current website or ad account on WhatsApp for an unvarnished audit with zero sales pressure.
            </p>
            <div className="proof-banner-actions">
              <a
                href={`${waBaseUrl}?text=${encodeURIComponent("Hi Digitrust Solutions, I reviewed your verified client results and dashboard metrics. I want to discuss advertising for my business.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="proof-whatsapp-btn"
                aria-label="Discuss your campaign with Digitrust Solutions on WhatsApp"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.777.82 2.791.82 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.586-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.764 0-3.421-.462-4.869-1.268l-7.131 1.868 1.898-6.945c-.908-1.516-1.428-3.29-1.428-5.187 0-5.514 4.486-10 10-10 5.514 0 10 4.486 10 10z"/>
                </svg>
                <span>Discuss Your Campaign on WhatsApp (+91 92117 34699)</span>
              </a>
            </div>
            <div className="proof-links-row">
              <Link href="/services/meta-ads" className="proof-service-link">
                Explore Meta Ads Management Service →
              </Link>
              <Link href="/services/ecommerce-account-management" className="proof-service-link">
                Explore Marketplace Services (Amazon, Flipkart &amp; Meesho) →
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* Lightbox Modal for Full Resolution Screenshot Inspection */}
      {activeModalItem && (
        <div 
          className="proof-lightbox-backdrop" 
          onClick={() => setActiveModalItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={
            activeModalItem.type === "payment"
              ? `Verified ${activeModalItem.item.amount} Payment Receipt Inspection`
              : `${activeModalItem.item.industry} Dashboard Inspection`
          }
        >
          <div className="proof-lightbox-content" onClick={(e) => e.stopPropagation()}>
            {activeModalItem.type === "payment" ? (
              <>
                <div className="proof-lightbox-header">
                  <div>
                    <span className="proof-lightbox-tag">Verified Payment • {activeModalItem.item.platform}</span>
                    <h4 className="proof-lightbox-title">{activeModalItem.item.milestoneTitle}</h4>
                    <div className="proof-lightbox-metrics-row">
                      <span style={{ color: "#34d399", fontWeight: 800 }}>{activeModalItem.item.amount} Cleared</span>
                      <span>•</span>
                      <span>{activeModalItem.item.badge}</span>
                      <span>•</span>
                      <span>{activeModalItem.item.date}</span>
                      <span>•</span>
                      <span>{activeModalItem.item.clientType}</span>
                    </div>
                  </div>
                  <button 
                    className="proof-lightbox-close"
                    onClick={() => setActiveModalItem(null)}
                    aria-label="Close payment receipt inspection"
                  >
                    ✕
                  </button>
                </div>

                <div className="proof-lightbox-image-wrap" style={{ display: "flex", justifyContent: "center", padding: "16px 12px", background: "#060d16" }}>
                  <Image
                    src={activeModalItem.item.imageSrc}
                    alt={`Verified ${activeModalItem.item.amount} payment receipt for ${activeModalItem.item.milestoneTitle}`}
                    width={750}
                    height={1000}
                    className="proof-lightbox-payment-img"
                  />
                </div>

                <div className="proof-lightbox-footer">
                  <div className="proof-lightbox-account">
                    <strong>Client Dialogue:</strong> &ldquo;{activeModalItem.item.chatQuote}&rdquo; — {activeModalItem.item.dialogueNote}
                  </div>
                  <a
                    href={`${waBaseUrl}?text=${encodeURIComponent(activeModalItem.item.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proof-card-wa-btn"
                    style={{ maxWidth: "260px" }}
                  >
                    Inquire on WhatsApp →
                  </a>
                </div>
              </>
            ) : (
              <>
                <div className="proof-lightbox-header">
                  <div>
                    <span className="proof-lightbox-tag">{activeModalItem.item.industry}</span>
                    <h4 className="proof-lightbox-title">{activeModalItem.item.title}</h4>
                    <div className="proof-lightbox-metrics-row">
                      <span>{activeModalItem.item.totalLeads}</span>
                      <span>•</span>
                      <span>CPL: {activeModalItem.item.costPerLead}</span>
                      <span>•</span>
                      <span>{activeModalItem.item.leadsConverted}</span>
                      <span>•</span>
                      <span style={{ color: "#34d399", fontWeight: 700 }}>Conversion: {activeModalItem.item.conversionRate}</span>
                    </div>
                  </div>
                  <button 
                    className="proof-lightbox-close"
                    onClick={() => setActiveModalItem(null)}
                    aria-label="Close dashboard inspection"
                  >
                    ✕
                  </button>
                </div>

                <div className="proof-lightbox-image-wrap">
                  <Image
                    src={activeModalItem.item.imageSrc}
                    alt={`${activeModalItem.item.industry} Dashboard Screenshot`}
                    width={1920}
                    height={1080}
                    className="proof-lightbox-full-img"
                  />
                </div>

                <div className="proof-lightbox-footer">
                  <div className="proof-lightbox-account">
                    <strong>Account on Screen:</strong> {activeModalItem.item.accountShown}
                  </div>
                  <a
                    href={`${waBaseUrl}?text=${encodeURIComponent(activeModalItem.item.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proof-card-wa-btn"
                    style={{ maxWidth: "260px" }}
                  >
                    Discuss on WhatsApp →
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
