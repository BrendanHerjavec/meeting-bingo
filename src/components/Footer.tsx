export default function Footer() {
  return (
    <footer className="text-center py-6 px-4 text-xs text-gray-400 dark:text-gray-600">
      <p>
        Built by{' '}
        <a
          href="https://www.linkedin.com/in/brendanherjavec/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-violet-500 transition-colors"
        >
          Brendan Herjavec
        </a>
        {' | '}
        52 Week AI Build Challenge
      </p>
    </footer>
  );
}
