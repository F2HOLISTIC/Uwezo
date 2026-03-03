export type UserRole = "mmiliki"|"mkurugenzi"|"mwalimu"|"patron"|"matron"|"fedha"|"mzazi"|"mwanafunzi"
export type HaliAda = "haijalipiwa"|"sehemu"|"imelipwa"
export type HaliMatokeo = "imefungwa"|"imefunguliwa"
export type HaliMalipo = "inasubiri"|"imethibitishwa"|"ilikataliwa"
export type Muhula = "kwanza"|"pili"|"tatu"

export interface Mtumiaji {
  id: string; role: UserRole; jina_kamili: string
  simu?: string; barua_pepe?: string; picha_url?: string
  imefungwa: boolean; created_at: string
}
export interface Darasa {
  id: string; jina: string; jina_kamili: string
  mwalimu_id?: string; chumba?: string
}
export interface Mwanafunzi {
  id: string; namba_usajili: string
  jina_la_kwanza: string; jina_la_kati?: string; jina_la_ukoo: string
  jinsia: "me"|"ke"; tarehe_kuzaliwa?: string
  darasa_id: string; mzazi_id?: string; picha_url?: string
  hali_matokeo: HaliMatokeo; hali_ada: HaliAda
  amehitimu: boolean; mwaka_kusajiliwa: number; created_at: string
  darasa?: Darasa; mzazi?: Mtumiaji
}
export interface Malipo {
  id: string; namba_malipo: string; mwanafunzi_id: string
  mwaka_wa_masomo: number; muhula: Muhula
  kiasi_kinachohitajika: number; kiasi_kilicholipwa: number
  njia_malipo?: string; namba_muamala?: string
  hali: HaliMalipo; imethibitishwa_na?: string
  tarehe_kuthibitisha?: string; created_at: string
  mwanafunzi?: any
}
export interface Risiti {
  id: string; namba_risiti: string; malipo_id: string
  mwanafunzi_id: string; kiasi: number
  tarehe_kutolewa: string; pdf_url?: string; mwanafunzi?: any
}
export interface TaarifaAfya {
  id: string; mwanafunzi_id: string; aina: string
  maelezo: string; ni_dharura: boolean
  uzito_kg?: number; urefu_cm?: number; joto_celsius?: number
  dawa_iliyotolewa?: string; ilirekodiwa_na: string; created_at: string
}
export interface Notification {
  id: string; mpokeaji_id: string; aina: string
  kichwa: string; ujumbe: string; kiungo?: string
  imesomwa: boolean; created_at: string
}
