export default function MapSection() {
  return (
    <section className="bg-navy-deep pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-2xl overflow-hidden border border-white/8 h-72 lg:h-96">
          <iframe
            title="JM Electrical & Testing Ltd — Arncott, Oxfordshire"
            src="https://www.google.com/maps/embed/v1/place?q=Arncott,+Oxfordshire,+UK&key=AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFmBWY"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.8)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
