import { homeContent } from "@/constants/home";
import type { HomeContent } from "@/types/home";

// Home page content
async function getHomeContent(): Promise<HomeContent> {
  return homeContent;
}

export const homeApi = { getHomeContent };
