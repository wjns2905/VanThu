import type { PartnerBadgeId } from '../types';

const PARTNER_STYLES: Record<
  PartnerBadgeId,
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
  'vietravel-air': {
    abbr: 'VU',
    bg: 'bg-[#0E4A86]',
    fg: 'text-[#FDE047]',
    ring: 'border-[#0E4A86]/20',
  },
  dsvn: {
    abbr: 'DSVN',
    bg: 'bg-[#1D4E89]',
    fg: 'text-white',
    ring: 'border-[#1D4E89]/20',
  },
  'laman-express': {
    abbr: 'LAMAN',
    bg: 'bg-[#3A4D63]',
    fg: 'text-[#E6C77A]',
    ring: 'border-[#3A4D63]/20',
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
  'thanh-buoi': {
    abbr: 'TB',
    bg: 'bg-[#1565C0]',
    fg: 'text-white',
    ring: 'border-[#1565C0]/20',
  },
  'xanh-sm': {
    abbr: 'XANH',
    bg: 'bg-[#00A88F]',
    fg: 'text-white',
    ring: 'border-[#00A88F]/20',
  },
  grab: {
    abbr: 'GRAB',
    bg: 'bg-[#00B14F]',
    fg: 'text-white',
    ring: 'border-[#00B14F]/20',
  },
  'mai-linh': {
    abbr: 'ML',
    bg: 'bg-[#008C45]',
    fg: 'text-[#FFF200]',
    ring: 'border-[#008C45]/20',
  },
  vinasun: {
    abbr: 'VNS',
    bg: 'bg-[#0D7A3F]',
    fg: 'text-white',
    ring: 'border-[#0D7A3F]/20',
  },
  'be-car': {
    abbr: 'BE',
    bg: 'bg-[#FFC400]',
    fg: 'text-[#182D31]',
    ring: 'border-[#FFC400]/40',
  },
  'lado-taxi': {
    abbr: 'LADO',
    bg: 'bg-[#2E7D32]',
    fg: 'text-white',
    ring: 'border-[#2E7D32]/20',
  },
  vinpearl: {
    abbr: 'VP',
    bg: 'bg-[#1D3E6E]',
    fg: 'text-[#F3C669]',
    ring: 'border-[#1D3E6E]/20',
  },
  'muong-thanh': {
    abbr: 'MT',
    bg: 'bg-[#7A5228]',
    fg: 'text-[#FCE7B2]',
    ring: 'border-[#7A5228]/20',
  },
  flamingo: {
    abbr: 'FLM',
    bg: 'bg-[#D64550]',
    fg: 'text-white',
    ring: 'border-[#D64550]/20',
  },
  'silk-path': {
    abbr: 'SP',
    bg: 'bg-[#233942]',
    fg: 'text-[#D6B88D]',
    ring: 'border-[#233942]/20',
  },
  fusion: {
    abbr: 'FUS',
    bg: 'bg-[#3C6E71]',
    fg: 'text-white',
    ring: 'border-[#3C6E71]/20',
  },
  'madame-lan': {
    abbr: 'MDL',
    bg: 'bg-[#8F3A2B]',
    fg: 'text-[#FFF4E0]',
    ring: 'border-[#8F3A2B]/20',
  },
  'huong-lien': {
    abbr: 'HL',
    bg: 'bg-[#A64B2A]',
    fg: 'text-white',
    ring: 'border-[#A64B2A]/20',
  },
  'nhu-ngoc': {
    abbr: 'NN',
    bg: 'bg-[#3B6947]',
    fg: 'text-white',
    ring: 'border-[#3B6947]/20',
  },
  'ba-buoi': {
    abbr: 'BB',
    bg: 'bg-[#C98A1B]',
    fg: 'text-white',
    ring: 'border-[#C98A1B]/20',
  },
  'cong-caphe': {
    abbr: 'CỘNG',
    bg: 'bg-[#364A36]',
    fg: 'text-[#F4EFE6]',
    ring: 'border-[#364A36]/20',
  },
  'sun-world': {
    abbr: 'SUN',
    bg: 'bg-[#D9381E]',
    fg: 'text-[#FFF1B8]',
    ring: 'border-[#D9381E]/20',
  },
  vinwonders: {
    abbr: 'VW',
    bg: 'bg-[#5B3E96]',
    fg: 'text-white',
    ring: 'border-[#5B3E96]/20',
  },
  'ky-uc-hoi-an': {
    abbr: 'HA',
    bg: 'bg-[#B45309]',
    fg: 'text-white',
    ring: 'border-[#B45309]/20',
  },
  'tinh-hoa-bac-bo': {
    abbr: 'THBB',
    bg: 'bg-[#2B648F]',
    fg: 'text-white',
    ring: 'border-[#2B648F]/20',
  },
};

export function PartnerLogo({
  partnerId,
  size = 'md',
}: {
  partnerId: PartnerBadgeId;
  size?: 'sm' | 'md';
}) {
  const st = PARTNER_STYLES[partnerId];
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-xl border font-display font-extrabold tracking-tight ${st.bg} ${st.fg} ${st.ring} ${
        size === 'sm' ? 'h-8 px-2.5 text-[11px]' : 'h-10 min-w-12 px-2.5 text-xs'
      }`}
    >
      {st.abbr}
    </span>
  );
}
