/**
 * PUSHKAR KARATE ACADEMY — Phase 01 Demo Configuration
 *
 * Replace the clearly marked placeholders below when the academy owner
 * supplies official contact information and the permanent intro film.
 */

export const ACADEMY_CONFIG = {
  brandName: "PUSHKAR KARATE ACADEMY",
  tagline: "Strength. Respect. Dedication. The spirit of Karate.",
  heroHeadline: "DISCIPLINE BUILDS CHARACTER.",
  /**
   * Permanent Academy Introduction Video Path
   * To replace: swap the file at /public/video/academy-intro.mp4
   * (or update this path to your hosted MP4/WebM asset).
   */
  introVideo: {
    src: "/video/academy-intro.mp4",
    poster: "/images/hero.jpg",
    isPlaceholder: true,
    title: "Pushkar Karate Academy — Introduction Film",
  },
  /**
   * Contact Information Placeholders
   * Displayed after the introduction video ends AND in the footer.
   */
  contact: {
    ownerName: "[ACADEMY OWNER NAME — TO BE SUPPLIED]",
    phone: "[CONTACT NUMBER — TO BE SUPPLIED]",
    address: "[ACADEMY FULL ADDRESS — TO BE SUPPLIED]",
    socials: [
      {
        platform: "Instagram",
        label: "[INSTAGRAM HANDLE — TO BE SUPPLIED]",
        href: "#contact",
      },
      {
        platform: "Facebook",
        label: "[FACEBOOK PAGE — TO BE SUPPLIED]",
        href: "#contact",
      },
      {
        platform: "YouTube",
        label: "[YOUTUBE CHANNEL — TO BE SUPPLIED]",
        href: "#contact",
      },
    ],
  },
  /**
   * Visual Preview Only — Fictional Sample Announcement
   * Phase 02 will power live single-current-update publishing.
   */
  sampleUpdate: {
    badge: "VISUAL PREVIEW · SAMPLE ANNOUNCEMENT",
    category: "COMPETITION NOTICE (FICTIONAL SAMPLE)",
    title: "District Karate Championship — Team Selection & Kata Rehearsal",
    dateLabel: "SAMPLE DATE · UPCOMING SEASON",
    summary:
      "This spotlight illustrates how Pushkar Karate Academy will showcase its single active academy update—whether an upcoming tournament, belt grading, or dojo notice—without cluttering visitors with outdated archives.",
  },
} as const;
