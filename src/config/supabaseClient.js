import { createClient } from '@supabase/supabase-js';

// Replace with your Supabase project credentials
const SUPABASE_URL = "https://ywmbmspdxxqykxqjyazf.supabase.co";
const SUPABASE_SERVICE_ROLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl3bWJtc3BkeHhxeWt4cWp5YXpmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY4MjI5MzYsImV4cCI6MjA3MjM5ODkzNn0.HXvTdzcMN3uHuaw5xs7Pp_FrMUOAsGtLSRaSqrvqAcA";

export const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
