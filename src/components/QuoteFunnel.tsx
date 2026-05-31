import { useState, type FormEvent } from 'react';
import {
  Flame, Wrench, Settings2, Droplet, Zap,
  Home, Building2, CircleHelp,
  Phone, CircleCheck,
} from 'lucide-react';

const WEBHOOK_URL = import.meta.env.PUBLIC_WEBHOOK_URL as string || '';

type ServiceType = 'new-boiler' | 'repair' | 'service' | 'plumbing' | 'emergency' | '';
type PropertyType = 'house' | 'flat' | 'bungalow' | 'other' | '';
type BedroomsType = '1-2' | '3-4' | '5+' | '';
type BoilerType   = 'combi' | 'system' | 'regular' | 'not-sure' | '';
type BoilerAge    = 'under-5' | '5-10' | '10-15' | '15+' | 'not-sure' | '';

interface FormData {
  serviceType:  ServiceType;
  propertyType: PropertyType;
  bedrooms:     BedroomsType;
  boilerType:   BoilerType;
  boilerAge:    BoilerAge;
  name:         string;
  phone:        string;
  postcode:     string;
  email:        string;
}

const SERVICE_OPTIONS = [
  { value: 'new-boiler', label: 'New Boiler'    },
  { value: 'repair',     label: 'Boiler Repair' },
  { value: 'service',    label: 'Boiler Service' },
  { value: 'plumbing',   label: 'Plumbing'       },
  { value: 'emergency',  label: 'Emergency'      },
] as const;

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'new-boiler': <Flame    size={26} strokeWidth={1.5} />,
  'repair':     <Wrench   size={26} strokeWidth={1.5} />,
  'service':    <Settings2 size={26} strokeWidth={1.5} />,
  'plumbing':   <Droplet  size={26} strokeWidth={1.5} />,
  'emergency':  <Zap      size={26} strokeWidth={1.5} />,
};

const PROPERTY_OPTIONS = [
  { value: 'house',    label: 'House'    },
  { value: 'flat',     label: 'Flat'     },
  { value: 'bungalow', label: 'Bungalow' },
  { value: 'other',    label: 'Other'    },
] as const;

const PROPERTY_ICONS: Record<string, React.ReactNode> = {
  'house':    <Home       size={22} strokeWidth={1.5} />,
  'flat':     <Building2  size={22} strokeWidth={1.5} />,
  'bungalow': <Home       size={22} strokeWidth={1.5} />,
  'other':    <CircleHelp size={22} strokeWidth={1.5} />,
};

const BEDROOM_OPTIONS = [
  { value: '1-2', label: '1–2 beds' },
  { value: '3-4', label: '3–4 beds' },
  { value: '5+',  label: '5+ beds'  },
] as const;

const BOILER_TYPE_OPTIONS = [
  { value: 'combi',    label: 'Combi',          desc: 'Heats water on demand' },
  { value: 'system',   label: 'System',         desc: 'Hot water cylinder' },
  { value: 'regular',  label: 'Regular / Back', desc: 'Older style with tank' },
  { value: 'not-sure', label: 'Not Sure',       desc: 'We\'ll work it out' },
] as const;

const BOILER_AGE_OPTIONS = [
  { value: 'under-5',  label: 'Under 5 years' },
  { value: '5-10',     label: '5–10 years'    },
  { value: '10-15',    label: '10–15 years'   },
  { value: '15+',      label: '15+ years'     },
  { value: 'not-sure', label: 'Not sure'      },
] as const;

const isBoilerRelated = (s: ServiceType) =>
  ['new-boiler', 'repair', 'service', 'emergency'].includes(s);

export default function QuoteFunnel() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>({
    serviceType: '', propertyType: '', bedrooms: '',
    boilerType: '', boilerAge: '', name: '', phone: '', postcode: '', email: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  const totalSteps = isBoilerRelated(data.serviceType) ? 4 : 3;
  const progress   = Math.round((step / totalSteps) * 100);

  const next = () => setStep(s => s + 1);
  const back = () => setStep(s => s - 1);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!data.phone.replace(/\D/g, '').match(/^\d{10,11}$/)) {
      setPhoneError('Please enter a valid UK phone number');
      return;
    }
    setPhoneError('');
    setSubmitting(true);
    setSubmitError(false);

    const payload = {
      ...data,
      source: 'website-quote-form',
      timestamp: new Date().toISOString(),
    };

    try {
      if (WEBHOOK_URL && !WEBHOOK_URL.includes('TODO') && !WEBHOOK_URL.includes('⚠️')) {
        await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        // Dev mode — log to console when webhook not set
        console.info('[PrimePlumb QuoteFunnel] Webhook not configured. Payload:', payload);
      }
      setSubmitted(true);
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'generate_lead', {
          event_category: 'contact',
          event_label: data.serviceType,
        });
      }
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  // ── Success state ─────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="text-center py-10 px-4">
        <div className="flex justify-center mb-4">
          <CircleCheck size={56} strokeWidth={1.5} className="text-brand-green" />
        </div>
        <h3 className="font-display font-black text-2xl text-white mb-2">
          Got it, thanks {data.name.split(' ')[0]}!
        </h3>
        <p className="text-white/70 mb-6">
          Nathan will call you on <strong className="text-white">{data.phone}</strong> within 2 hours.
          If it's urgent, call him now:
        </p>
        <a href="tel:+447508767023"
           className="inline-flex items-center gap-2 bg-brand-green text-white font-bold px-7 py-3.5 rounded-xl hover:bg-green-600 transition-colors">
          <Phone size={18} strokeWidth={2} />
          Call 07508 767023
        </a>
      </div>
    );
  }

  return (
    <div>
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-white/50 mb-1.5">
          <span>Step {step} of {totalSteps}</span>
          <span>{progress}% complete</span>
        </div>
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-green rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* ── Step 1: Service type ─────────────────────────────────────────── */}
      {step === 1 && (
        <div>
          <h3 className="font-display font-bold text-xl text-white mb-1">What do you need?</h3>
          <p className="text-white/50 text-sm mb-5">Select the service you're looking for</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {SERVICE_OPTIONS.map(opt => (
              <button
                key={opt.value}
                type="button"
                onClick={() => { setData(d => ({ ...d, serviceType: opt.value as ServiceType })); next(); }}
                className={`option-btn py-5 ${data.serviceType === opt.value ? 'selected' : ''}`}
              >
                <span className="text-brand-navy mb-1">{SERVICE_ICONS[opt.value]}</span>
                <span className="text-xs font-bold text-brand-navy">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Step 2: Property details ─────────────────────────────────────── */}
      {step === 2 && (
        <div>
          <h3 className="font-display font-bold text-xl text-white mb-1">About your property</h3>
          <p className="text-white/50 text-sm mb-5">Helps us give you an accurate price</p>

          <p className="text-white/70 text-sm font-semibold mb-2">Property type</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
            {PROPERTY_OPTIONS.map(opt => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setData(d => ({ ...d, propertyType: opt.value as PropertyType }))}
                className={`option-btn py-4 ${data.propertyType === opt.value ? 'selected' : ''}`}
              >
                <span className="text-brand-navy mb-1">{PROPERTY_ICONS[opt.value]}</span>
                <span className="text-xs font-bold text-brand-navy">{opt.label}</span>
              </button>
            ))}
          </div>

          <p className="text-white/70 text-sm font-semibold mb-2">Number of bedrooms</p>
          <div className="grid grid-cols-3 gap-2 mb-6">
            {BEDROOM_OPTIONS.map(opt => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setData(d => ({ ...d, bedrooms: opt.value as BedroomsType }))}
                className={`option-btn py-3 ${data.bedrooms === opt.value ? 'selected' : ''}`}
              >
                <span className="text-xs font-bold text-brand-navy">{opt.label}</span>
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={back}
              className="flex-1 border-2 border-white/20 text-white/60 font-semibold py-3 rounded-xl hover:border-white/40 hover:text-white transition-all text-sm">
              ← Back
            </button>
            <button
              type="button"
              onClick={next}
              disabled={!data.propertyType || !data.bedrooms}
              className="flex-[2] bg-brand-green text-white font-bold py-3 rounded-xl hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              Next →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 3: Boiler details (boiler-related services only) ─────────── */}
      {step === 3 && isBoilerRelated(data.serviceType) && (
        <div>
          <h3 className="font-display font-bold text-xl text-white mb-1">About your boiler</h3>
          <p className="text-white/50 text-sm mb-5">Don't worry if you're unsure; we can help identify it</p>

          <p className="text-white/70 text-sm font-semibold mb-2">Current boiler type</p>
          <div className="grid grid-cols-2 gap-2 mb-5">
            {BOILER_TYPE_OPTIONS.map(opt => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setData(d => ({ ...d, boilerType: opt.value as BoilerType }))}
                className={`option-btn py-4 text-left gap-1 ${data.boilerType === opt.value ? 'selected' : ''}`}
              >
                <span className="text-xs font-bold text-brand-navy">{opt.label}</span>
                <span className="text-[10px] text-gray-400">{opt.desc}</span>
              </button>
            ))}
          </div>

          <p className="text-white/70 text-sm font-semibold mb-2">Approximate boiler age</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
            {BOILER_AGE_OPTIONS.map(opt => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setData(d => ({ ...d, boilerAge: opt.value as BoilerAge }))}
                className={`option-btn py-3 ${data.boilerAge === opt.value ? 'selected' : ''}`}
              >
                <span className="text-xs font-bold text-brand-navy">{opt.label}</span>
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={back}
              className="flex-1 border-2 border-white/20 text-white/60 font-semibold py-3 rounded-xl hover:border-white/40 hover:text-white transition-all text-sm">
              ← Back
            </button>
            <button
              type="button"
              onClick={next}
              disabled={!data.boilerType || !data.boilerAge}
              className="flex-[2] bg-brand-green text-white font-bold py-3 rounded-xl hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              Next →
            </button>
          </div>
        </div>
      )}

      {/* ── Final step: contact details ───────────────────────────────────── */}
      {((step === 3 && !isBoilerRelated(data.serviceType)) || step === 4) && (
        <form onSubmit={handleSubmit}>
          <h3 className="font-display font-bold text-xl text-white mb-1">Your details</h3>
          <p className="text-white/50 text-sm mb-5">Nathan will call you within 2 hours</p>

          <div className="space-y-3 mb-5">
            <div>
              <label className="block text-white/70 text-xs font-semibold mb-1" htmlFor="qf-name">
                Full Name *
              </label>
              <input
                id="qf-name"
                type="text"
                required
                autoComplete="name"
                value={data.name}
                onChange={e => setData(d => ({ ...d, name: e.target.value }))}
                placeholder="Jane Smith"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-green focus:bg-white/15 transition-all"
              />
            </div>
            <div>
              <label className="block text-white/70 text-xs font-semibold mb-1" htmlFor="qf-phone">
                Phone Number *
              </label>
              <input
                id="qf-phone"
                type="tel"
                required
                autoComplete="tel"
                value={data.phone}
                onChange={e => { setData(d => ({ ...d, phone: e.target.value })); setPhoneError(''); }}
                placeholder="07700 900 123"
                className={`w-full bg-white/10 border text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:bg-white/15 transition-all ${phoneError ? 'border-red-400' : 'border-white/20 focus:border-brand-green'}`}
              />
              {phoneError && <p className="text-red-400 text-xs mt-1">{phoneError}</p>}
            </div>
            <div>
              <label className="block text-white/70 text-xs font-semibold mb-1" htmlFor="qf-postcode">
                Postcode *
              </label>
              <input
                id="qf-postcode"
                type="text"
                required
                autoComplete="postal-code"
                value={data.postcode}
                onChange={e => setData(d => ({ ...d, postcode: e.target.value.toUpperCase() }))}
                placeholder="CF48 1AB"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-green focus:bg-white/15 transition-all"
              />
            </div>
            <div>
              <label className="block text-white/70 text-xs font-semibold mb-1" htmlFor="qf-email">
                Email <span className="text-white/30 font-normal">(optional)</span>
              </label>
              <input
                id="qf-email"
                type="email"
                autoComplete="email"
                value={data.email}
                onChange={e => setData(d => ({ ...d, email: e.target.value }))}
                placeholder="jane@example.com"
                className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-green focus:bg-white/15 transition-all"
              />
            </div>
          </div>

          {submitError && (
            <div className="bg-red-500/20 border border-red-400/30 text-red-200 text-sm rounded-xl px-4 py-3 mb-4">
              Something went wrong. Please call us directly on{' '}
              <a href="tel:+447508767023" className="font-bold underline">07508 767023</a>.
            </div>
          )}

          <div className="flex gap-3">
            <button type="button" onClick={back}
              className="flex-1 border-2 border-white/20 text-white/60 font-semibold py-3 rounded-xl hover:border-white/40 hover:text-white transition-all text-sm">
              ← Back
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-[2] bg-brand-green text-white font-bold py-3 rounded-xl hover:bg-green-600 disabled:opacity-60 disabled:cursor-wait transition-all flex items-center justify-center gap-2">
              {submitting ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Sending...
                </>
              ) : (
                'Get My Fixed Quote →'
              )}
            </button>
          </div>

          <p className="text-white/30 text-xs text-center mt-3">
            No spam. Your details are used only to send you a quote.
          </p>
        </form>
      )}
    </div>
  );
}
