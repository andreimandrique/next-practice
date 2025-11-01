import Link from "next/link";

export default function Sidebar() {
  return (
    <ul>
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/dashboard/profile">Profile</Link>
      <Link href="/dashboard/post">Post</Link>
    </ul>
  );
}
