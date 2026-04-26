import { redirect } from "next/navigation";
import { POSTER_START_ROUTE } from "@/lib/poster-start";

export default function StartAliasPage() {
  redirect(POSTER_START_ROUTE);
}
