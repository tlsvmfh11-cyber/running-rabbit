import type { Metadata } from "next";
import HomePageClient from "../components/HomePageClient";
import { TOPIC_ROUTES } from "../../data/seoContent";

const route = TOPIC_ROUTES.find((r) => r.path === "/directions")!;

export const metadata: Metadata = {
  title: route.title,
  description: route.description,
  alternates: { canonical: "https://daltorunningrabbit.com/directions/" },
  openGraph: {
    title: route.title,
    description: route.description,
    url: "https://daltorunningrabbit.com/directions/",
  },
};

export default function DirectionsPage() {
  return <HomePageClient initialPath="/directions" />;
}
