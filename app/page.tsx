import type { Metadata } from "next";
import { RoomExperience } from "@/components/room/RoomExperience";
import { CrawlableContent } from "@/components/seo/CrawlableContent";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <CrawlableContent />
      <RoomExperience />
    </>
  );
}
