import { Redirect, type Href } from "expo-router";

import { useAuth } from "@/providers/auth";

export default function Index() {
  const { isAuthenticated } = useAuth();
  const destination = (isAuthenticated ? "/dashboard" : "/login") as Href;

  return <Redirect href={destination} />;
}
