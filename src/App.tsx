import Link from "./components/Link";
import MusicPlayer from "./components/MusicPlayer";
import Profile from "./components/Profile";

function App() {
  return (
    <div className="bg-linear-to-tl from-indigo-600 to-indigo-900 font-sans min-h-screen flex flex-col gap-5 items-center justify-center px-5">
      <Profile />
      <div className="w-full flex flex-col items-center gap-3">
        <Link
          href="https://www.instagram.com/samirtaghiyevv/"
          icon="/instagram.png"
          title="Instagram"
        />
        <Link
          href="https://www.tiktok.com/@samirtaghiyevv"
          icon="/tiktok.png"
          title="TikTok"
        />
        <Link
          href="https://github.com/samirtaghiyevv"
          icon="/github.png"
          title="GitHub"
        />
        <Link
          href="https://www.threads.com/@samirtaghiyevv"
          icon="/threads.png"
          title="Threads"
        />
        <Link
          href="https://x.com/@iamsamirtagiyev"
          icon="/twitter.png"
          title="Twitter(X)"
        />
        <Link
          href="https://www.linkedin.com/in/samir-tagiyev-6834562b1/?locale=tr"
          icon="/linkedin.png"
          title="Linkedin"
        />
      </div>
      <MusicPlayer />
    </div>
  );
}

export default App;
