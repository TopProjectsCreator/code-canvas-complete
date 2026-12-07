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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      agent_skills: {
        Row: {
          created_at: string
          description: string | null
          icon: string | null
          id: string
          instruction: string
          is_enabled: boolean
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          instruction: string
          is_enabled?: boolean
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          instruction?: string
          is_enabled?: boolean
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_review_suggestions: {
        Row: {
          created_at: string
          file_path: string
          id: string
          line_end: number | null
          line_start: number | null
          project_id: string
          severity: string
          status: string
          suggestion: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_path: string
          id?: string
          line_end?: number | null
          line_start?: number | null
          project_id: string
          severity?: string
          status?: string
          suggestion: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          file_path?: string
          id?: string
          line_end?: number | null
          line_start?: number | null
          project_id?: string
          severity?: string
          status?: string
          suggestion?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_review_suggestions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_usage_tracking: {
        Row: {
          created_at: string
          id: string
          model_tier: string
          request_count: number
          usage_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          model_tier: string
          request_count?: number
          usage_date?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          model_tier?: string
          request_count?: number
          usage_date?: string
          user_id?: string
        }
        Relationships: []
      }
      allowed_oauth_return_hosts: {
        Row: {
          admin_notes: string | null
          app_name: string
          created_at: string
          host: string
          logo_url: string | null
          note: string | null
          owner_id: string | null
          public_description: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          app_name: string
          created_at?: string
          host: string
          logo_url?: string | null
          note?: string | null
          owner_id?: string | null
          public_description?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          app_name?: string
          created_at?: string
          host?: string
          logo_url?: string | null
          note?: string | null
          owner_id?: string | null
          public_description?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      chat_channel_members: {
        Row: {
          channel_id: string
          id: string
          joined_at: string
          last_read_at: string | null
          notification_prefs: NonNullable<Json>
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel_id: string
          id?: string
          joined_at?: string
          last_read_at?: string | null
          notification_prefs?: NonNullable<Json>
          role?: string
          user_id: string
        }
        Update: {
          channel_id?: string
          id?: string
          joined_at?: string
          last_read_at?: string | null
          notification_prefs?: NonNullable<Json>
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_channel_members_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "chat_channels"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_channels: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          id: string
          is_dm: boolean
          is_private: boolean
          name: string
          topic: string | null
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          is_dm?: boolean
          is_private?: boolean
          name: string
          topic?: string | null
          updated_at?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          is_dm?: boolean
          is_private?: boolean
          name?: string
          topic?: string | null
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_channels_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "chat_workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_message_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_size: number
          file_type: string
          id: string
          message_id: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_size?: number
          file_type?: string
          id?: string
          message_id: string
          storage_path: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number
          file_type?: string
          id?: string
          message_id?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_message_attachments_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "chat_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_message_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_message_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "chat_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          body: string
          body_html: string | null
          channel_id: string
          created_at: string
          id: string
          is_edited: boolean
          is_pinned: boolean
          parent_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          body_html?: string | null
          channel_id: string
          created_at?: string
          id?: string
          is_edited?: boolean
          is_pinned?: boolean
          parent_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          body?: string
          body_html?: string | null
          channel_id?: string
          created_at?: string
          id?: string
          is_edited?: boolean
          is_pinned?: boolean
          parent_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "chat_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "chat_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_user_presence: {
        Row: {
          custom_status_emoji: string | null
          custom_status_text: string | null
          last_seen_at: string
          status: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          custom_status_emoji?: string | null
          custom_status_text?: string | null
          last_seen_at?: string
          status?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          custom_status_emoji?: string | null
          custom_status_text?: string | null
          last_seen_at?: string
          status?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_user_presence_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "chat_workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_workspaces: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          icon_url: string | null
          id: string
          name: string
          team_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          icon_url?: string | null
          id?: string
          name: string
          team_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          icon_url?: string | null
          id?: string
          name?: string
          team_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_workspaces_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      code_comments: {
        Row: {
          content: string
          created_at: string
          file_path: string
          id: string
          line_number: number
          parent_id: string | null
          project_id: string
          resolved: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          file_path: string
          id?: string
          line_number: number
          parent_id?: string | null
          project_id: string
          resolved?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          file_path?: string
          id?: string
          line_number?: number
          parent_id?: string | null
          project_id?: string
          resolved?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "code_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "code_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "code_comments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      code_reviews: {
        Row: {
          created_at: string
          description: string | null
          file_paths: string[] | null
          id: string
          project_id: string
          requester_id: string
          reviewer_id: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          file_paths?: string[] | null
          id?: string
          project_id: string
          requester_id: string
          reviewer_id: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          file_paths?: string[] | null
          id?: string
          project_id?: string
          requester_id?: string
          reviewer_id?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "code_reviews_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      comments: {
        Row: {
          author_id: string
          content: string
          created_at: string | null
          depth: number
          id: string
          parent_id: string | null
          thread_id: string
          updated_at: string | null
          vote_score: number
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content: string
          created_at?: string | null
          depth?: number
          id?: string
          parent_id?: string | null
          thread_id: string
          updated_at?: string | null
          vote_score?: number
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string | null
          depth?: number
          id?: string
          parent_id?: string | null
          thread_id?: string
          updated_at?: string | null
          vote_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "comments_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "threads"
            referencedColumns: ["id"]
          },
        ]
      }
      context_pins: {
        Row: {
          content: string
          created_at: string
          id: string
          label: string
          pin_type: string
          project_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          label: string
          pin_type?: string
          project_id?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          label?: string
          pin_type?: string
          project_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "context_pins_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      deployment_pipelines: {
        Row: {
          created_at: string
          id: string
          last_run_at: string | null
          name: string
          project_id: string
          status: string
          steps: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_run_at?: string | null
          name: string
          project_id: string
          status?: string
          steps?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_run_at?: string | null
          name?: string
          project_id?: string
          status?: string
          steps?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deployment_pipelines_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      env_secrets: {
        Row: {
          created_at: string
          encrypted_value: string
          id: string
          key: string
          project_id: string
          scope: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          encrypted_value: string
          id?: string
          key: string
          project_id: string
          scope?: string
        }
        Update: {
          created_at?: string
          encrypted_value?: string
          id?: string
          key?: string
          project_id?: string
          scope?: string
        }
        Relationships: [
          {
            foreignKeyName: "env_secrets_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      extension_reviews: {
        Row: {
          created_at: string
          extension_id: string
          id: string
          reviewer_notes: string | null
          status: string
          submitted_by: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          extension_id: string
          id?: string
          reviewer_notes?: string | null
          status?: string
          submitted_by: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          extension_id?: string
          id?: string
          reviewer_notes?: string | null
          status?: string
          submitted_by?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "extension_reviews_extension_id_fkey"
            columns: ["extension_id"]
            isOneToOne: false
            referencedRelation: "extensions"
            referencedColumns: ["id"]
          },
        ]
      }
      extension_versions: {
        Row: {
          changelog: string | null
          created_at: string
          extension_id: string
          id: string
          source_bundle_url: string
          version: string
        }
        ComputedFields: never
        Insert: {
          changelog?: string | null
          created_at?: string
          extension_id: string
          id?: string
          source_bundle_url: string
          version: string
        }
        Update: {
          changelog?: string | null
          created_at?: string
          extension_id?: string
          id?: string
          source_bundle_url?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "extension_versions_extension_id_fkey"
            columns: ["extension_id"]
            isOneToOne: false
            referencedRelation: "extensions"
            referencedColumns: ["id"]
          },
        ]
      }
      extensions: {
        Row: {
          created_at: string
          description: string | null
          id: string
          install_count: number
          manifest: NonNullable<Json>
          name: string
          owner_id: string
          slug: string
          status: string
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          install_count?: number
          manifest?: NonNullable<Json>
          name: string
          owner_id: string
          slug: string
          status?: string
          updated_at?: string
          version?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          install_count?: number
          manifest?: NonNullable<Json>
          name?: string
          owner_id?: string
          slug?: string
          status?: string
          updated_at?: string
          version?: string
        }
        Relationships: []
      }
      global_whiteboard: {
        Row: {
          created_at: string
          id: string
          scene: NonNullable<Json>
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          scene?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          scene?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      inbox_rules: {
        Row: {
          actions: NonNullable<Json>
          conditions: NonNullable<Json>
          created_at: string
          enabled: boolean
          id: string
          match: string
          name: string
          position: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actions?: NonNullable<Json>
          conditions?: NonNullable<Json>
          created_at?: string
          enabled?: boolean
          id?: string
          match?: string
          name?: string
          position?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          actions?: NonNullable<Json>
          conditions?: NonNullable<Json>
          created_at?: string
          enabled?: boolean
          id?: string
          match?: string
          name?: string
          position?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      installed_extensions: {
        Row: {
          extension_id: string
          id: string
          installed_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          extension_id: string
          id?: string
          installed_at?: string
          user_id: string
        }
        Update: {
          extension_id?: string
          id?: string
          installed_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "installed_extensions_extension_id_fkey"
            columns: ["extension_id"]
            isOneToOne: false
            referencedRelation: "extensions"
            referencedColumns: ["id"]
          },
        ]
      }
      mcp_servers: {
        Row: {
          api_key: string | null
          created_at: string
          description: string | null
          id: string
          is_enabled: boolean
          name: string
          updated_at: string
          url: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_key?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_enabled?: boolean
          name: string
          updated_at?: string
          url: string
          user_id: string
        }
        Update: {
          api_key?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_enabled?: boolean
          name?: string
          updated_at?: string
          url?: string
          user_id?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          attachments: NonNullable<Json>
          body_html: string
          created_at: string
          id: string
          kind: string
          labels: string[]
          read_at: string | null
          recipient_id: string
          sender_id: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          body_html?: string
          created_at?: string
          id?: string
          kind?: string
          labels?: string[]
          read_at?: string | null
          recipient_id: string
          sender_id: string
          subject?: string
        }
        Update: {
          attachments?: NonNullable<Json>
          body_html?: string
          created_at?: string
          id?: string
          kind?: string
          labels?: string[]
          read_at?: string | null
          recipient_id?: string
          sender_id?: string
          subject?: string
        }
        Relationships: []
      }
      parts_inventory: {
        Row: {
          ai_details: Json | null
          category: string
          compatible_with: string[] | null
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          location: string | null
          location_detail: string | null
          manufacturer: string | null
          name: string
          part_number: string | null
          platform: string
          quantity: number
          specifications: Json | null
          tags: string[] | null
          team_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_details?: Json | null
          category?: string
          compatible_with?: string[] | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          location?: string | null
          location_detail?: string | null
          manufacturer?: string | null
          name: string
          part_number?: string | null
          platform?: string
          quantity?: number
          specifications?: Json | null
          tags?: string[] | null
          team_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_details?: Json | null
          category?: string
          compatible_with?: string[] | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          location?: string | null
          location_detail?: string | null
          manufacturer?: string | null
          name?: string
          part_number?: string | null
          platform?: string
          quantity?: number
          specifications?: Json | null
          tags?: string[] | null
          team_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "parts_inventory_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          karma: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          karma?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          karma?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_bookmarks: {
        Row: {
          created_at: string
          id: string
          project_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          project_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          project_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_bookmarks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_collaborators: {
        Row: {
          accepted: boolean
          created_at: string
          id: string
          invited_by: string
          invited_email: string | null
          project_id: string
          role: Database["public"]["Enums"]["collab_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted?: boolean
          created_at?: string
          id?: string
          invited_by: string
          invited_email?: string | null
          project_id: string
          role?: Database["public"]["Enums"]["collab_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          accepted?: boolean
          created_at?: string
          id?: string
          invited_by?: string
          invited_email?: string | null
          project_id?: string
          role?: Database["public"]["Enums"]["collab_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_collaborators_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_stars: {
        Row: {
          created_at: string
          id: string
          project_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          project_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          project_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_stars_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          created_at: string
          description: string | null
          files: NonNullable<Json>
          folder_names: string[]
          forked_from: string | null
          id: string
          is_public: boolean | null
          language: string | null
          name: string
          publish_slug: string | null
          published_at: string | null
          stars_count: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          files?: NonNullable<Json>
          folder_names?: string[]
          forked_from?: string | null
          id?: string
          is_public?: boolean | null
          language?: string | null
          name: string
          publish_slug?: string | null
          published_at?: string | null
          stars_count?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          files?: NonNullable<Json>
          folder_names?: string[]
          forked_from?: string | null
          id?: string
          is_public?: boolean | null
          language?: string | null
          name?: string
          publish_slug?: string | null
          published_at?: string | null
          stars_count?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_forked_from_fkey"
            columns: ["forked_from"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      prompt_history: {
        Row: {
          created_at: string
          id: string
          model: string | null
          project_id: string | null
          prompt: string
          response: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          model?: string | null
          project_id?: string | null
          prompt: string
          response?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          model?: string | null
          project_id?: string | null
          prompt?: string
          response?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prompt_history_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      redactor_model_pricing: {
        Row: {
          cost_input: number
          cost_output: number
          model_id: string
          provider_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          cost_input: number
          cost_output: number
          model_id: string
          provider_id: string
          updated_at?: string | null
        }
        Update: {
          cost_input?: number
          cost_output?: number
          model_id?: string
          provider_id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      redactor_model_routers: {
        Row: {
          created_at: string
          fallback_on: string
          fallback_status_codes: number[] | null
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fallback_on?: string
          fallback_status_codes?: number[] | null
          id: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          fallback_on?: string
          fallback_status_codes?: number[] | null
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      redactor_provider_keys: {
        Row: {
          base_url: string | null
          created_at: string
          encrypted_key: string
          id: string
          iv: string
          label: string
          provider: string
          salt: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          base_url?: string | null
          created_at?: string
          encrypted_key: string
          id: string
          iv: string
          label: string
          provider: string
          salt: string
          user_id: string
        }
        Update: {
          base_url?: string | null
          created_at?: string
          encrypted_key?: string
          id?: string
          iv?: string
          label?: string
          provider?: string
          salt?: string
          user_id?: string
        }
        Relationships: []
      }
      redactor_proxy_keys: {
        Row: {
          allowed_providers: string[]
          created_at: string
          expires_at: string | null
          id: string
          ip_allowlist: string[]
          key_hash: string
          key_prefix: string
          last_used_at: string | null
          log_requests: boolean
          monthly_cap_usd: number | null
          name: string
          rate_limit_rpm: number | null
          redact_images: boolean
          redact_videos: boolean
          revoked_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allowed_providers?: string[]
          created_at?: string
          expires_at?: string | null
          id: string
          ip_allowlist?: string[]
          key_hash: string
          key_prefix: string
          last_used_at?: string | null
          log_requests?: boolean
          monthly_cap_usd?: number | null
          name: string
          rate_limit_rpm?: number | null
          redact_images?: boolean
          redact_videos?: boolean
          revoked_at?: string | null
          user_id: string
        }
        Update: {
          allowed_providers?: string[]
          created_at?: string
          expires_at?: string | null
          id?: string
          ip_allowlist?: string[]
          key_hash?: string
          key_prefix?: string
          last_used_at?: string | null
          log_requests?: boolean
          monthly_cap_usd?: number | null
          name?: string
          rate_limit_rpm?: number | null
          redact_images?: boolean
          redact_videos?: boolean
          revoked_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      redactor_redaction_rules: {
        Row: {
          created_at: string
          enabled: boolean
          id: string
          label: string
          pattern: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          id: string
          label: string
          pattern: string
          user_id: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: string
          label?: string
          pattern?: string
          user_id?: string
        }
        Relationships: []
      }
      redactor_request_logs: {
        Row: {
          cost_usd: number | null
          created_at: string
          error: string | null
          id: string
          input_tokens: number | null
          latency_ms: number | null
          model: string | null
          output_tokens: number | null
          provider: string
          proxy_key_id: string | null
          redactions: Json | null
          status: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cost_usd?: number | null
          created_at?: string
          error?: string | null
          id?: string
          input_tokens?: number | null
          latency_ms?: number | null
          model?: string | null
          output_tokens?: number | null
          provider: string
          proxy_key_id?: string | null
          redactions?: Json | null
          status: number
          user_id: string
        }
        Update: {
          cost_usd?: number | null
          created_at?: string
          error?: string | null
          id?: string
          input_tokens?: number | null
          latency_ms?: number | null
          model?: string | null
          output_tokens?: number | null
          provider?: string
          proxy_key_id?: string | null
          redactions?: Json | null
          status?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "redactor_request_logs_proxy_key_id_fkey"
            columns: ["proxy_key_id"]
            isOneToOne: false
            referencedRelation: "redactor_proxy_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      redactor_router_steps: {
        Row: {
          api_shape: string
          base_url: string | null
          created_at: string
          enabled: boolean
          encrypted_key: string | null
          id: string
          iv: string | null
          model: string
          provider_key_id: string | null
          router_id: string
          salt: string | null
          step_order: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_shape?: string
          base_url?: string | null
          created_at?: string
          enabled?: boolean
          encrypted_key?: string | null
          id: string
          iv?: string | null
          model: string
          provider_key_id?: string | null
          router_id: string
          salt?: string | null
          step_order: number
          user_id: string
        }
        Update: {
          api_shape?: string
          base_url?: string | null
          created_at?: string
          enabled?: boolean
          encrypted_key?: string | null
          id?: string
          iv?: string | null
          model?: string
          provider_key_id?: string | null
          router_id?: string
          salt?: string | null
          step_order?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "redactor_router_steps_provider_key_id_fkey"
            columns: ["provider_key_id"]
            isOneToOne: false
            referencedRelation: "redactor_provider_keys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "redactor_router_steps_router_id_fkey"
            columns: ["router_id"]
            isOneToOne: false
            referencedRelation: "redactor_model_routers"
            referencedColumns: ["id"]
          },
        ]
      }
      redactor_secrets: {
        Row: {
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          value: string
        }
        Update: {
          key?: string
          value?: string
        }
        Relationships: []
      }
      session_recordings: {
        Row: {
          created_at: string
          duration_ms: number
          ended_at: string | null
          id: string
          project_id: string
          replay_events: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms?: number
          ended_at?: string | null
          id?: string
          project_id: string
          replay_events?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          duration_ms?: number
          ended_at?: string | null
          id?: string
          project_id?: string
          replay_events?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "session_recordings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      team_custom_templates: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          files: NonNullable<Json>
          icon: string | null
          id: string
          is_required: boolean
          language: string
          name: string
          team_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          files?: NonNullable<Json>
          icon?: string | null
          id?: string
          is_required?: boolean
          language?: string
          name: string
          team_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          files?: NonNullable<Json>
          icon?: string | null
          id?: string
          is_required?: boolean
          language?: string
          name?: string
          team_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_custom_templates_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_form_responses: {
        Row: {
          answers: NonNullable<Json>
          form_id: string
          id: string
          submitted_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          form_id: string
          id?: string
          submitted_at?: string
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          form_id?: string
          id?: string
          submitted_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_form_responses_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "team_forms"
            referencedColumns: ["id"]
          },
        ]
      }
      team_forms: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          fields: NonNullable<Json>
          id: string
          is_active: boolean
          team_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          fields?: NonNullable<Json>
          id?: string
          is_active?: boolean
          team_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          fields?: NonNullable<Json>
          id?: string
          is_active?: boolean
          team_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_forms_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_members: {
        Row: {
          accepted: boolean
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          invited_at: string
          role: string
          spending_limit_cents: number | null
          team_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted?: boolean
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          invited_at?: string
          role?: string
          spending_limit_cents?: number | null
          team_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          accepted?: boolean
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          invited_at?: string
          role?: string
          spending_limit_cents?: number | null
          team_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_members_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_policies: {
        Row: {
          created_at: string
          id: string
          is_enforced: boolean
          policy_type: string
          policy_value: NonNullable<Json>
          team_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_enforced?: boolean
          policy_type: string
          policy_value?: NonNullable<Json>
          team_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_enforced?: boolean
          policy_type?: string
          policy_value?: NonNullable<Json>
          team_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_policies_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_spending: {
        Row: {
          amount_cents: number
          category: string
          description: string | null
          id: string
          recorded_at: string
          team_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number
          category?: string
          description?: string | null
          id?: string
          recorded_at?: string
          team_id: string
          user_id: string
        }
        Update: {
          amount_cents?: number
          category?: string
          description?: string | null
          id?: string
          recorded_at?: string
          team_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_spending_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      teams: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          owner_id: string
          settings: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          owner_id: string
          settings?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          owner_id?: string
          settings?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      thread_categories: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      thread_whiteboards: {
        Row: {
          created_at: string
          scene: NonNullable<Json>
          thread_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          scene?: NonNullable<Json>
          thread_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          scene?: NonNullable<Json>
          thread_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "thread_whiteboards_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: true
            referencedRelation: "threads"
            referencedColumns: ["id"]
          },
        ]
      }
      threads: {
        Row: {
          author_id: string
          category: string | null
          comment_count: number
          content: string
          created_at: string | null
          id: string
          pinned: boolean
          title: string
          updated_at: string | null
          vote_score: number
        }
        ComputedFields: never
        Insert: {
          author_id: string
          category?: string | null
          comment_count?: number
          content?: string
          created_at?: string | null
          id?: string
          pinned?: boolean
          title: string
          updated_at?: string | null
          vote_score?: number
        }
        Update: {
          author_id?: string
          category?: string | null
          comment_count?: number
          content?: string
          created_at?: string | null
          id?: string
          pinned?: boolean
          title?: string
          updated_at?: string | null
          vote_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "threads_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      user_api_keys: {
        Row: {
          api_key: string
          created_at: string
          id: string
          provider: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_key: string
          created_at?: string
          id?: string
          provider: string
          updated_at?: string
          user_id: string
        }
        Update: {
          api_key?: string
          created_at?: string
          id?: string
          provider?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      votes: {
        Row: {
          comment_id: string | null
          created_at: string | null
          id: string
          thread_id: string | null
          user_id: string
          value: number
        }
        ComputedFields: never
        Insert: {
          comment_id?: string | null
          created_at?: string | null
          id?: string
          thread_id?: string | null
          user_id: string
          value: number
        }
        Update: {
          comment_id?: string | null
          created_at?: string | null
          id?: string
          thread_id?: string | null
          user_id?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "votes_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "votes_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "threads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "votes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      webauthn_credentials: {
        Row: {
          created_at: string
          credential_id: string
          device_name: string | null
          id: string
          public_key: string
          sign_count: number
          transports: string[] | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credential_id: string
          device_name?: string | null
          id?: string
          public_key: string
          sign_count?: number
          transports?: string[] | null
          user_id: string
        }
        Update: {
          created_at?: string
          credential_id?: string
          device_name?: string | null
          id?: string
          public_key?: string
          sign_count?: number
          transports?: string[] | null
          user_id?: string
        }
        Relationships: []
      }
      whiteboard_snapshots: {
        Row: {
          board_id: string
          board_kind: string
          created_at: string
          created_by: string | null
          element_count: number
          id: string
          scene: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          board_id: string
          board_kind: string
          created_at?: string
          created_by?: string | null
          element_count?: number
          id?: string
          scene: NonNullable<Json>
        }
        Update: {
          board_id?: string
          board_kind?: string
          created_at?: string
          created_by?: string | null
          element_count?: number
          id?: string
          scene?: NonNullable<Json>
        }
        Relationships: []
      }
    }
    Views: {
      oauth_apps_public: {
        Row: {
          app_name: string | null
          created_at: string | null
          host: string | null
          logo_url: string | null
          public_description: string | null
        }
        ComputedFields: never
        Insert: {
          app_name?: string | null
          created_at?: string | null
          host?: string | null
          logo_url?: string | null
          public_description?: string | null
        }
        Update: {
          app_name?: string | null
          created_at?: string | null
          host?: string | null
          logo_url?: string | null
          public_description?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      create_dm_channel: {
        Args: { _target_user_id: string; _workspace_id: string }
        Returns: {
          created_at: string
          created_by: string
          description: string | null
          id: string
          is_dm: boolean
          is_private: boolean
          name: string
          topic: string | null
          updated_at: string
          workspace_id: string
        }
        SetofOptions: {
          from: "*"
          to: "chat_channels"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      decrement_extension_installs: {
        Args: { ext_id: string }
        Returns: undefined
      }
      get_total_canvases_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_extension_installs: {
        Args: { ext_id: string }
        Returns: undefined
      }
      is_chat_channel_admin: {
        Args: { _channel_id: string; _user_id: string }
        Returns: boolean
      }
      is_chat_channel_member: {
        Args: { _channel_id: string; _user_id: string }
        Returns: boolean
      }
      is_chat_workspace_member: {
        Args: { _user_id: string; _workspace_id: string }
        Returns: boolean
      }
      is_oauth_return_host_allowed: {
        Args: { _host: string }
        Returns: boolean
      }
      is_team_member: {
        Args: { _team_id: string; _user_id: string }
        Returns: boolean
      }
      is_team_owner: {
        Args: { _team_id: string; _user_id: string }
        Returns: boolean
      }
      project_folder_names: { Args: { _files: Json }; Returns: string[] }
      save_global_whiteboard_scene: {
        Args: {
          _app_state?: Json
          _board_id: string
          _elements: Json
          _new_files?: Json
        }
        Returns: undefined
      }
      save_thread_whiteboard_scene: {
        Args: {
          _app_state?: Json
          _elements: Json
          _new_files?: Json
          _thread_id: string
        }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "user"
      collab_role: "viewer" | "editor" | "admin"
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
      app_role: ["admin", "user"],
      collab_role: ["viewer", "editor", "admin"],
    },
  },
} as const
