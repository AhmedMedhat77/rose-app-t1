import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <main>
      <h1>Not Found</h1>
      <p>Could not find requested resource</p>
      <Link href="/">Return Home</Link>
    </main>
  );
}
