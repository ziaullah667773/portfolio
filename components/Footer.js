import { profile } from "../data/portfolio";

export default function Footer() {
  return <footer className="bg-gray-900 border-t border-gray-700 py-6 text-center text-gray-400 text-base">© {new Date().getFullYear()} {profile.name}</footer>;
}
