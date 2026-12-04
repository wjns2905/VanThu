import type { PartnerOffer } from '../types';

const PARTNER_STYLES: Record<
  PartnerOffer['partnerId'],
  { abbr: string; bg: string; fg: string; ring: string }
> = {
  'vietnam-airlines': {
    abbr: 'VNA',
    bg: 'bg-[#005776]',
    fg: 'text-[#F5D061]',
    ring: 'border-[#005776]/20',
  },
  vietjet: {
    abbr: 'VJ',
    bg: 'bg-[#D71920]',
    fg: 'text-[#FFE600]',
    ring: 'border-[#D71920]/20',
  },
  bamboo: {
    abbr: 'QH',
    bg: 'bg-[#007D4B]',
    fg: 'text-white',
    ring: 'border-[#007D4B]/20',
  },
  dsvn: {
    abbr: 'DSVN',
    bg: 'bg-[#1D4E89]',
    fg: 'text-white',
    ring: 'border-[#1D4E89]/20',
  },
  futa: {
    abbr: 'FUTA',
    bg: 'bg-[#EE5A24]',
    fg: 'text-white',
    ring: 'border-[#EE5A24]/20',
  },
  'sao-viet': {
    abbr: 'SV',
    bg: 'bg-[#2B6C61]',
    fg: 'text-white',
    ring: 'border-[#2B6C61]/20',
  },
};

export function PartnerLogo({
  partnerId,
  size = 'md',
}: {
  partnerId: PartnerOffer['partnerId'];
  size?: 'sm' | 'md';
}) {
  const st = PARTNER_STYLES[partnerId];
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-xl border font-display font-extrabold tracking-tight ${st.bg} ${st.fg} ${st.ring} ${
        size === 'sm' ? 'h-8 px-2.5 text-[11px]' : 'h-10 w-12 text-xs'
      }`}
    >
      {st.abbr}
    </span>
  );
}
