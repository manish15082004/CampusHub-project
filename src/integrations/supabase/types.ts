export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      achievement_claims: {
        Row: {
          category: string
          certificate_path: string
          created_at: string
          event_date: string | null
          id: string
          points: number
          reviewed_by: string | null
          reviewer_note: string
          status: string
          student_id: string
          title: string
        }
        Insert: {
          category?: string
          certificate_path: string
          created_at?: string
          event_date?: string | null
          id?: string
          points?: number
          reviewed_by?: string | null
          reviewer_note?: string
          status?: string
          student_id: string
          title: string
        }
        Update: {
          category?: string
          certificate_path?: string
          created_at?: string
          event_date?: string | null
          id?: string
          points?: number
          reviewed_by?: string | null
          reviewer_note?: string
          status?: string
          student_id?: string
          title?: string
        }
        Relationships: []
      }
      activity_hours: {
        Row: {
          activity: string
          created_at: string
          hours: number
          id: string
          logged_by: string
          source_application_id: string | null
          student_id: string
        }
        Insert: {
          activity: string
          created_at?: string
          hours: number
          id?: string
          logged_by: string
          source_application_id?: string | null
          student_id: string
        }
        Update: {
          activity?: string
          created_at?: string
          hours?: number
          id?: string
          logged_by?: string
          source_application_id?: string | null
          student_id?: string
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          actor: string | null
          created_at: string
          details: string
          id: string
        }
        Insert: {
          action: string
          actor?: string | null
          created_at?: string
          details?: string
          id?: string
        }
        Update: {
          action?: string
          actor?: string | null
          created_at?: string
          details?: string
          id?: string
        }
        Relationships: []
      }
      committee_applications: {
        Row: {
          committee_id: string
          created_at: string
          id: string
          message: string
          status: string
          student_id: string
        }
        Insert: {
          committee_id: string
          created_at?: string
          id?: string
          message?: string
          status?: string
          student_id: string
        }
        Update: {
          committee_id?: string
          created_at?: string
          id?: string
          message?: string
          status?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "committee_applications_committee_id_fkey"
            columns: ["committee_id"]
            isOneToOne: false
            referencedRelation: "committees"
            referencedColumns: ["id"]
          },
        ]
      }
      committee_heads: {
        Row: {
          committee_id: string
          id: string
          user_id: string
        }
        Insert: {
          committee_id: string
          id?: string
          user_id: string
        }
        Update: {
          committee_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "committee_heads_committee_id_fkey"
            columns: ["committee_id"]
            isOneToOne: false
            referencedRelation: "committees"
            referencedColumns: ["id"]
          },
        ]
      }
      committees: {
        Row: {
          capacity: number
          category: string
          contact: string
          created_at: string
          description: string
          id: string
          members_count: number
          name: string
          recruiting: boolean
          updated_at: string
        }
        Insert: {
          capacity?: number
          category?: string
          contact?: string
          created_at?: string
          description?: string
          id?: string
          members_count?: number
          name: string
          recruiting?: boolean
          updated_at?: string
        }
        Update: {
          capacity?: number
          category?: string
          contact?: string
          created_at?: string
          description?: string
          id?: string
          members_count?: number
          name?: string
          recruiting?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      event_registrations: {
        Row: {
          attended: boolean
          created_at: string
          event_id: string
          id: string
          student_id: string
        }
        Insert: {
          attended?: boolean
          created_at?: string
          event_id: string
          id?: string
          student_id: string
        }
        Update: {
          attended?: boolean
          created_at?: string
          event_id?: string
          id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_registrations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          committee_id: string | null
          created_at: string
          created_by: string | null
          description: string
          event_date: string
          flyer_url: string | null
          id: string
          organizer: string
          start_time: string
          title: string
          venue: string
        }
        Insert: {
          committee_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          event_date: string
          flyer_url?: string | null
          id?: string
          organizer?: string
          start_time?: string
          title: string
          venue?: string
        }
        Update: {
          committee_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          event_date?: string
          flyer_url?: string | null
          id?: string
          organizer?: string
          start_time?: string
          title?: string
          venue?: string
        }
        Relationships: []
      }
      hall_of_fame: {
        Row: {
          achievement: string
          category: string
          created_at: string
          detail: string
          id: string
          name: string
          photo_path: string | null
          year: number
        }
        Insert: {
          achievement: string
          category?: string
          created_at?: string
          detail?: string
          id?: string
          name: string
          photo_path?: string | null
          year?: number
        }
        Update: {
          achievement?: string
          category?: string
          created_at?: string
          detail?: string
          id?: string
          name?: string
          photo_path?: string | null
          year?: number
        }
        Relationships: []
      }
      issued_certificates: {
        Row: {
          created_at: string
          file_path: string
          id: string
          issued_by: string
          note: string
          student_id: string
          title: string
        }
        Insert: {
          created_at?: string
          file_path: string
          id?: string
          issued_by: string
          note?: string
          student_id: string
          title: string
        }
        Update: {
          created_at?: string
          file_path?: string
          id?: string
          issued_by?: string
          note?: string
          student_id?: string
          title?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          link: string
          read: boolean
          title: string
          user_id: string
        }
        Insert: {
          body?: string
          created_at?: string
          id?: string
          link?: string
          read?: boolean
          title: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          link?: string
          read?: boolean
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          department: string
          full_name: string
          id: string
          onboarded: boolean
          phone: string
          roll_number: string
          target_hours: number
          year_of_study: string
        }
        Insert: {
          created_at?: string
          department?: string
          full_name?: string
          id: string
          onboarded?: boolean
          phone?: string
          roll_number?: string
          target_hours?: number
          year_of_study?: string
        }
        Update: {
          created_at?: string
          department?: string
          full_name?: string
          id?: string
          onboarded?: boolean
          phone?: string
          roll_number?: string
          target_hours?: number
          year_of_study?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      volunteer_applications: {
        Row: {
          created_at: string
          drive_id: string
          hours_awarded: number | null
          id: string
          proof_path: string | null
          reviewed_by: string | null
          reviewer_note: string
          status: string
          student_id: string
          student_note: string
        }
        Insert: {
          created_at?: string
          drive_id: string
          hours_awarded?: number | null
          id?: string
          proof_path?: string | null
          reviewed_by?: string | null
          reviewer_note?: string
          status?: string
          student_id: string
          student_note?: string
        }
        Update: {
          created_at?: string
          drive_id?: string
          hours_awarded?: number | null
          id?: string
          proof_path?: string | null
          reviewed_by?: string | null
          reviewer_note?: string
          status?: string
          student_id?: string
          student_note?: string
        }
        Relationships: [
          {
            foreignKeyName: "volunteer_applications_drive_id_fkey"
            columns: ["drive_id"]
            isOneToOne: false
            referencedRelation: "volunteer_drives"
            referencedColumns: ["id"]
          },
        ]
      }
      volunteer_drives: {
        Row: {
          created_at: string
          created_by: string
          deadline: string
          default_hours: number
          description: string
          event_id: string | null
          id: string
          slots: number
          title: string
        }
        Insert: {
          created_at?: string
          created_by: string
          deadline: string
          default_hours?: number
          description?: string
          event_id?: string | null
          id?: string
          slots?: number
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string
          deadline?: string
          default_hours?: number
          description?: string
          event_id?: string | null
          id?: string
          slots?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "volunteer_drives_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      audit: { Args: { _action: string; _details: string }; Returns: undefined }
      drive_counts: {
        Args: never
        Returns: {
          applied: number
          drive_id: string
          selected: number
        }[]
      }
      event_counts: {
        Args: never
        Returns: {
          attended: number
          event_id: string
          registered: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_committee_head: {
        Args: { _committee_id: string; _user_id: string }
        Returns: boolean
      }
      is_event_owner: {
        Args: { _event_id: string; _user_id: string }
        Returns: boolean
      }
      leaderboard: {
        Args: never
        Returns: {
          department: string
          full_name: string
          hours: number
          points: number
          student_id: string
        }[]
      }
      notify: {
        Args: { _body: string; _link: string; _title: string; _user: string }
        Returns: undefined
      }
      student_name: { Args: { _id: string }; Returns: string }
    }
    Enums: {
      app_role: "faculty" | "student"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["faculty", "student"],
    },
  },
} as const
