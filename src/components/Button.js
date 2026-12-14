export default function Button({ children }) {
  const styles =
    "rounded-lg bg-emerald-800 px-5 py-2 font-medium text-white transition-colors hover:-translate-y-1 hover:bg-[#83E68E]";

  return <button className={styles}>{children}</button>;
}
