import { createClient } from "@supabase/supabase-js"

export const supabase = createClient(
  "https://ruekmifykoecwqcdalgt.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ1ZWttaWZ5a29lY3dxY2RhbGd0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI1MzQyNDMsImV4cCI6MjA4ODExMDI0M30.lKQxNhnsaO41WGWaO-pw3CUZ-3EtGJLgr3poNDyRORg"
)
