export interface NavItem { label: string; href: string }
export interface Service { title: string; description: string; icon: string; image?: string }
export interface Machine { id: string; name: string; make: string; capacity?: string; note?: string; image?: string; qty: number }
export interface Industry { title: string; description: string; icon: string }
export interface Instrument { name: string; make?: string; range?: string }
export interface EnquiryPayload {
  name: string; company?: string; email: string; phone: string;
  industry?: string; service?: string; message: string; website?: string;
}
