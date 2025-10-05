import { motion } from 'framer-motion';

export default function Poster() {
  return (
    <motion.div
      className="min-h-0 w-full flex items-center justify-center p-6 bg-gradient-to-br from-pink-300 via-sky-300 to-violet-300"
      animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
      transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
      style={{ backgroundSize: '400% 400%' }}
    >
      <div className="w-[900px] h-auto bg-white rounded-2xl shadow-2xl p-10 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-gradient-to-tr from-amber-300 to-rose-400 opacity-40 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-tr from-teal-300 to-sky-400 opacity-40 blur-3xl" />
        <div className="absolute top-1/3 -right-10 w-48 h-48 rotate-12 rounded-xl bg-gradient-to-tr from-fuchsia-300 to-indigo-300 opacity-40 blur-xl" />

        {/* Header */}
        <div className="relative z-10 flex items-center gap-4">
          <div className="px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-fuchsia-500 to-sky-500 text-white shadow-lg">FIRST SESSION FREE</div>
          <div className="px-4 py-2 rounded-full text-sm font-semibold bg-slate-900/90 text-white shadow">$20 / hour after</div>
        </div>

        <h1 className="relative z-10 mt-6 text-6xl font-extrabold tracking-tight leading-tight">
          <span className="bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-rose-600 bg-clip-text text-transparent">Tutoring</span>
          <span className="block text-slate-800 text-2xl mt-2">Grades 1 – 6</span>
        </h1>

        <h2 className="relative z-10 mt-3 text-xl font-semibold text-slate-700">by Hudson Bear • Freshman at Grapevine Faith Christian School</h2>

        {/* Content rows */}
        <div className="relative z-10 mt-10 grid grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-800">What I help with</h3>
            <ul className="list-disc list-inside text-slate-700 leading-relaxed">
              <li>Homework support & study skills</li>
              <li>Reading, Writing, Science, Social Studies</li>
              <li>Test prep • Confidence • Organization</li>
            </ul>

            <div className="mt-6 p-4 rounded-xl border border-slate-200 bg-slate-50">
              <p className="text-sm text-slate-600">In-person preferred (online available)</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-800">Availability</h3>
            <div className="flex flex-wrap gap-2">
              {['Friday','Saturday','Sunday'].map((d)=> (
                <span key={d} className="px-3 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold shadow">
                  {d}
                </span>
              ))}
            </div>

            <h3 className="text-lg font-bold text-slate-800 mt-6">Rate</h3>
            <p className="text-slate-700"><span className="font-semibold">First session:</span> Free<br/>Then <span className="font-bold">$20/hour</span></p>
          </div>
        </div>

        {/* Contact */}
        <div className="relative z-10 mt-12 grid grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <p className="text-sm uppercase tracking-widest text-slate-500">Call / Text</p>
            <p className="text-4xl font-extrabold text-slate-900 mt-1">817‑715‑3875</p>
            <p className="text-lg font-bold text-slate-700 mt-2">or click the link below</p>
            <p className="text-slate-600 mt-2">Book your free first session today.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 mt-6 text-center text-xs text-slate-500">
          Hudson Bear Tutoring • Grades 1–6 • First Session Free • $20/hr
        </div>
      </div>
    </motion.div>
  );
}
