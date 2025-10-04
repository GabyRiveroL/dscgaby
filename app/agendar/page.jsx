import { trackClick } from "../../lib/track";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Agendar asesoría | COMPUSOL",
  description: "Reserva una asesoría remota o presencial con enlaces directos a Google Calendar.",
};

function gcUrl({ title, details, location = '', minutes = 30 }) {
  const start = new Date();
  const end = new Date(start.getTime() + minutes * 60000);
  // Google Calendar expects UTC-like format YYYYMMDDTHHmmssZ
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details,
    location,
    dates: `${fmt(start)}/${fmt(end)}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function AgendarPage() {
  const baseTitle = "Asesoría COMPUSOL";
  const details = "Asesoría técnica (remota o presencial). Indica tu preferencia en el evento o por WhatsApp.";

  const url30 = gcUrl({ title: baseTitle + " (30 min)", details, location: "Calle 6a. Norte S/N, Las Flores II, Pinotepa", minutes: 30 });
  const url60 = gcUrl({ title: baseTitle + " (60 min)", details, location: "Calle 6a. Norte S/N, Las Flores II, Pinotepa", minutes: 60 });

  return (
    <div className="min-h-dvh bg-white text-gray-900">
      <Header />
      <main className="section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Agendar asesoría</h1>
          <p className="mt-4 text-gray-600">Elige una duración y abre Google Calendar con el evento ya rellenado. Luego ajusta la fecha/hora y guarda.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" onClick={() => trackClick("schedule_click", { duration: 30 })} href={url30} target="_blank">Agendar 30 min</a>
            <a className="btn-secondary" onClick={() => trackClick("schedule_click", { duration: 60 })} href={url60} target="_blank">Agendar 60 min</a>
            <a className="btn-secondary" href="https://wa.me/529541580037?text=Hola%2C%20quiero%20agendar%20una%20asesor%C3%ADa." target="_blank">Coordinar por WhatsApp</a>
          </div>

          <div className="mt-10 rounded-2xl border bg-white p-6 shadow-sm">
            <div className="font-semibold">Tips</div>
            <ul className="mt-2 text-sm text-gray-700 list-disc list-inside space-y-1">
              <li>Puedes cambiar la fecha/hora en el formulario de Google Calendar antes de guardar.</li>
              <li>Si prefieres, envíanos tu disponibilidad por WhatsApp y te proponemos un horario.</li>
              <li>Para asesoría remota, tendrás un enlace de videollamada en cuanto confirmemos.</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
