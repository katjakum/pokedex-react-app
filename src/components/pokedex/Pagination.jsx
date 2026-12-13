function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const buttonClass =
    "bg-[#90a399] px-4 py-2 rounded font-semibold transition duration-300 hover:bg-[#809188] disabled:opacity-40 disabled:hover:bg-[#90a399]";

  return (
    <nav className="flex items-center justify-center gap-4 mt-6" aria-label="Pages">
      <button
        className={buttonClass}
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
      >
        Previous
      </button>
      <span>
        Page {page} of {totalPages}
      </span>
      <button
        className={buttonClass}
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
      >
        Next
      </button>
    </nav>
  );
}

export default Pagination;
