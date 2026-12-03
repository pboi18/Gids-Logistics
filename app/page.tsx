import { HomePage } from "@/components/home-page";
import {
  createSeoMetadata,
  HOME_PAGE_DESCRIPTION,
  HOME_PAGE_TITLE,
} from "@/components/site-config";

export const metadata = createSeoMetadata(HOME_PAGE_TITLE, HOME_PAGE_DESCRIPTION, "/");

export default function Page() {
  return <HomePage />;
}
