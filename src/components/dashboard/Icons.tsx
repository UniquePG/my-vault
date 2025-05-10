// components/icons.tsx
import React, { JSX } from 'react';
import {
  Mail as LucideMail,
  Code as LucideCode,
  Film as LucideFilm,
  DollarSign as LucideDollarSign,
  Users as LucideUsers,
  Key as LucideKey,
  Shield as LucideShield,
} from 'lucide-react';
import { VaultItemType } from '../../../types/Types';

export const Mail: React.FC<React.SVGProps<SVGSVGElement>> = props => <LucideMail {...props} />;
export const Code: React.FC<React.SVGProps<SVGSVGElement>> = props => <LucideCode {...props} />;
export const Film: React.FC<React.SVGProps<SVGSVGElement>> = props => <LucideFilm {...props} />;
export const DollarSign: React.FC<React.SVGProps<SVGSVGElement>> = props => <LucideDollarSign {...props} />;
export const Users: React.FC<React.SVGProps<SVGSVGElement>> = props => <LucideUsers {...props} />;
export const KeyIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => <LucideKey {...props} />;
export const ShieldIcon: React.FC<React.SVGProps<SVGSVGElement>> = props => <LucideShield {...props} />;

export function getCategoryIcon(category: VaultItemType['category']): JSX.Element {
  switch (category) {
    case 'email':         return <Mail className="h-4 w-4" />;
    case 'developer':     return <Code className="h-4 w-4" />;
    case 'entertainment': return <Film className="h-4 w-4" />;
    case 'financial':     return <DollarSign className="h-4 w-4" />;
    case 'social':        return <Users className="h-4 w-4" />;
    default:              return <KeyIcon className="h-4 w-4" />;
  }
}
