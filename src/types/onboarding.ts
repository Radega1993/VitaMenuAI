export interface OnboardingQuestion {
  id: string
  type: string
  label: string
  validation?: {
    required?: boolean
    min?: number | string
    max?: number | string
    step?: number
    max_length?: number
    max_selected?: number
    min_selected?: number
    max_items?: number
    max_item_length?: number
  }
  options?: Array<{ value: string | number | boolean; label: string }>
  unit?: string
  placeholder?: string
  default?: any
  show_if?: {
    question_id: string
    operator: 'equals' | 'includes'
    value: any
  }
  storage_key: string
}

export interface OnboardingSection {
  section_id: string
  title: string
  questions: OnboardingQuestion[]
}

export interface OnboardingForm {
  form_id: string
  title: string
  sections: OnboardingSection[]
}

export interface OnboardingFormData {
  [key: string]: any
} 