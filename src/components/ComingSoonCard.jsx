export default function ComingSoonCard({ label }) {
  return (
    <div className="border border-dashed border-kuesa-green/40 rounded-2xl p-10 text-center">
      <div className="text-sm text-kuesa-text-secondary">
        {label} will be posted here soon. Check back shortly.
      </div>
    </div>
  );
}
