export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2";
  };
  public: {
    Tables: {
      advisor_enquiries: {
        Row: {
          college: string | null;
          created_at: string;
          email: string | null;
          id: string;
          interest: string | null;
          message: string | null;
          name: string;
          phone: string;
          quiz_answers: Json | null;
        };
        ComputedFields: never;
        Insert: {
          college?: string | null;
          created_at?: string;
          email?: string | null;
          id?: string;
          interest?: string | null;
          message?: string | null;
          name: string;
          phone: string;
          quiz_answers?: Json | null;
        };
        Update: {
          college?: string | null;
          created_at?: string;
          email?: string | null;
          id?: string;
          interest?: string | null;
          message?: string | null;
          name?: string;
          phone?: string;
          quiz_answers?: Json | null;
        };
        Relationships: [];
      };
      admin_profiles: {
        Row: { id: string; role: string; full_name: string | null; created_at: string };
        Insert: { id: string; role?: string; full_name?: string | null; created_at?: string };
        Update: { id?: string; role?: string; full_name?: string | null; created_at?: string };
        Relationships: [];
      };
      states: {
        Row: { id: string; name: string; sort_order: number; is_active: boolean; created_at: string };
        Insert: { id?: string; name: string; sort_order?: number; is_active?: boolean; created_at?: string };
        Update: { id?: string; name?: string; sort_order?: number; is_active?: boolean; created_at?: string };
        Relationships: [];
      };
      cities: {
        Row: { id: string; state_id: string | null; name: string; sort_order: number; is_active: boolean };
        Insert: { id?: string; state_id?: string | null; name: string; sort_order?: number; is_active?: boolean };
        Update: { id?: string; state_id?: string | null; name?: string; sort_order?: number; is_active?: boolean };
        Relationships: [];
      };
      categories: {
        Row: { id: string; name: string; sort_order: number; is_active: boolean };
        Insert: { id?: string; name: string; sort_order?: number; is_active?: boolean };
        Update: { id?: string; name?: string; sort_order?: number; is_active?: boolean };
        Relationships: [];
      };
      colleges: {
        Row: {
          id: string; name: string; slug: string | null; city_id: string | null; location_text: string | null;
          category_id: string | null; overview: string | null; fee: string | null; annual_fee_lakhs: number | null;
          duration: string | null; accreditation: string | null; website: string | null; is_published: boolean;
          sort_order: number; created_at: string; updated_at: string;
        };
        Insert: {
          id?: string; name: string; slug?: string | null; city_id?: string | null; location_text?: string | null;
          category_id?: string | null; overview?: string | null; fee?: string | null; annual_fee_lakhs?: number | null;
          duration?: string | null; accreditation?: string | null; website?: string | null; is_published?: boolean;
          sort_order?: number; created_at?: string; updated_at?: string;
        };
        Update: {
          id?: string; name?: string; slug?: string | null; city_id?: string | null; location_text?: string | null;
          category_id?: string | null; overview?: string | null; fee?: string | null; annual_fee_lakhs?: number | null;
          duration?: string | null; accreditation?: string | null; website?: string | null; is_published?: boolean;
          sort_order?: number; created_at?: string; updated_at?: string;
        };
        Relationships: [];
      };
      college_images: {
        Row: { id: string; college_id: string; storage_path: string; alt_text: string | null; caption: string | null; sort_order: number | null };
        Insert: { id?: string; college_id: string; storage_path: string; alt_text?: string | null; caption?: string | null; sort_order?: number | null };
        Update: { id?: string; college_id?: string; storage_path?: string; alt_text?: string | null; caption?: string | null; sort_order?: number | null };
        Relationships: [];
      };
      courses: {
        Row: { id: string; title: string; slug: string | null; category_id: string | null; duration: string | null; fee: string | null; annual_fee_lakhs: number | null; description: string | null; is_published: boolean; sort_order: number; created_at: string };
        Insert: { id?: string; title: string; slug?: string | null; category_id?: string | null; duration?: string | null; fee?: string | null; annual_fee_lakhs?: number | null; description?: string | null; is_published?: boolean; sort_order?: number; created_at?: string };
        Update: { id?: string; title?: string; slug?: string | null; category_id?: string | null; duration?: string | null; fee?: string | null; annual_fee_lakhs?: number | null; description?: string | null; is_published?: boolean; sort_order?: number; created_at?: string };
        Relationships: [];
      };
      college_courses: {
        Row: { college_id: string; course_id: string };
        Insert: { college_id: string; course_id: string };
        Update: { college_id?: string; course_id?: string };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
