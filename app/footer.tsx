import { A } from "./(post)/components/a";

export function Footer() {
  return (
    <footer className="p-6 pt-3 pb-6 flex text-xs text-center mt-3 dark:text-gray-400 text-gray-500 font-mono print-hidden">
      <div className="grow text-left">
        Marcel Mayer (
        <A target="_blank" href="https://twitter.com/servrox1337">
          @servrox1337
        </A>
        )
      </div>
      <div>
        <A target="_blank" href="https://github.com/servrox/blog">
          Source
        </A>
      </div>
    </footer>
  );
}
