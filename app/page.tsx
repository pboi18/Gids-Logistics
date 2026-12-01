import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

export const metadata: Metadata = {
  title: "Courier and Delivery Services in Calabar and Uyo",
  description:
    "GIDS Logistics provides courier and delivery services for individuals, online vendors, and businesses in Calabar and Uyo.",
};

export default function Page() {
  return <HomePage />;
}
