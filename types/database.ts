export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          plan: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          plan?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          plan?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      spaces: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string | null
          emoji: string | null
          source_text: string | null
          flashcard_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          description?: string | null
          emoji?: string | null
          source_text?: string | null
          flashcard_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          description?: string | null
          emoji?: string | null
          source_text?: string | null
          flashcard_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      flashcards: {
        Row: {
          id: string
          space_id: string
          user_id: string
          question: string
          answer: string
          difficulty: string
          next_review_at: string | null
          interval_days: number
          ease_factor: number
          review_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          space_id: string
          user_id: string
          question: string
          answer: string
          difficulty?: string
          next_review_at?: string | null
          interval_days?: number
          ease_factor?: number
          review_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          question?: string
          answer?: string
          difficulty?: string
          next_review_at?: string | null
          interval_days?: number
          ease_factor?: number
          review_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      review_sessions: {
        Row: {
          id: string
          user_id: string
          space_id: string
          cards_reviewed: number
          cards_known: number
          cards_unknown: number
          duration_seconds: number | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          space_id: string
          cards_reviewed?: number
          cards_known?: number
          cards_unknown?: number
          duration_seconds?: number | null
          created_at?: string
        }
        Update: {
          cards_reviewed?: number
          cards_known?: number
          cards_unknown?: number
          duration_seconds?: number | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      plan_type: 'free' | 'pro'
      difficulty_level: 'easy' | 'medium' | 'hard'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Convenience types
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Space = Database['public']['Tables']['spaces']['Row']
export type Flashcard = Database['public']['Tables']['flashcards']['Row']
export type ReviewSession = Database['public']['Tables']['review_sessions']['Row']
