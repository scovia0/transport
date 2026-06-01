import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-graphite via-ink to-black"></div>
        <div className="absolute inset-0 opacity-20" style={{backgroundImage:'radial-gradient(circle at 20% 30%, #d4af37 0%, transparent 40%)'}}></div>
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Travel Kigali, <span className="text-gold">Smarter</span>.
          </h1>
          <p className="mt-5 text-white/70 max-w-xl text-lg">
            Skip the queues. Book your bus ticket online, choose your route,
            pay digitally, and ride with peace of mind.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/schedules" className="btn btn-gold">Find a Bus</Link>
            <Link to="/register" className="btn btn-ghost">Create Account</Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
        {[
          {t:'Real-time Schedules', d:'Browse upcoming departures, filter by route and date.'},
          {t:'Digital Tickets', d:'Get a unique ticket code instantly after booking.'},
          {t:'Secure Payments', d:'Pay via MTN MoMo, Airtel Money or card — recorded safely.'},
        ].map((f,i)=>(
          <div key={i} className="card p-6">
            <div className="w-10 h-10 rounded-lg bg-gold/15 text-gold flex items-center justify-center text-xl mb-4">★</div>
            <h3 className="font-semibold text-lg">{f.t}</h3>
            <p className="text-white/60 text-sm mt-2">{f.d}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
