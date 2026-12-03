import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Weekly Report" },
    { name: "Description", content: "Welcome to Weekly Report!" },
  ];
}

export default function Home() {
  return (
    <div>
      <h1>Weekly Report</h1>
    </div>
  );
}
