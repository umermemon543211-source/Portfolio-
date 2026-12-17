/** The MU logo. The M's foot and the U's top are cut at the same angle, like one blade stroke. */
export default function Monogram() {
  return (
    <svg className="monogram" viewBox="0 0 100 60" aria-hidden="true">
      <path className="m" d="M0 60V0H12L27 26L42 0H54V60H42V24L27 49L12 24V48Z" />
      <path className="u" d="M59 0H71V41L78 48H88V12L100 0V60H73L59 46Z" />
    </svg>
  );
}
