// The section title used on every section: white word + cyan word.
export default function Heading({ first, second, sub }) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-4xl font-semibold text-white">{first} <span className="text-cyan-400">{second}</span></h2>
      {sub && <p className="text-gray-400 text-lg mt-3">{sub}</p>}
    </div>
  );
}
