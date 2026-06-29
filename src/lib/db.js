import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

let supabase = null;

// Initialize Supabase if environment variables are provided
if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
  supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
  console.log('Supabase client initialized successfully.');
} else {
  console.log('Supabase credentials not found. Falling back to local JSON database for development.');
}

const localDbPath = path.join(process.cwd(), 'data', 'helpers.json');

// Helper to ensure the local JSON database exists
function ensureLocalDb() {
  const dir = path.dirname(localDbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(localDbPath)) {
    fs.writeFileSync(localDbPath, JSON.stringify([], null, 2));
  }
}

/**
 * Saves helper information to either Supabase or a local JSON file fallback.
 * @param {Object} helperData - Object containing name, email, phone, helpType, and message.
 */
export async function saveHelper(helperData) {
  const record = {
    id: typeof window === 'undefined' ? Date.now().toString() : Math.random().toString(36).substr(2, 9),
    name: helperData.name,
    email: helperData.email,
    phone: helperData.phone || '',
    help_type: helperData.helpType,
    message: helperData.message || '',
    created_at: new Date().toISOString()
  };

  if (supabase) {
    const { data, error } = await supabase
      .from('helpers')
      .insert([record])
      .select();

    if (error) {
      console.error('Error inserting into Supabase:', error);
      throw error;
    }
    return data[0];
  } else {
    // Fallback: Save to local JSON file
    ensureLocalDb();
    try {
      const fileData = fs.readFileSync(localDbPath, 'utf8');
      const helpers = JSON.parse(fileData);
      helpers.push(record);
      fs.writeFileSync(localDbPath, JSON.stringify(helpers, null, 2));
      console.log('Saved collaborator in local DB (Fallback):', record);
      return record;
    } catch (err) {
      console.error('Error writing to local database file:', err);
      throw new Error('No se pudo guardar la información localmente.');
    }
  }
}

/**
 * Retrieves all registered helpers (for admin verification purposes).
 */
export async function getHelpers() {
  if (supabase) {
    const { data, error } = await supabase
      .from('helpers')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching helpers from Supabase:', error);
      throw error;
    }
    return data;
  } else {
    ensureLocalDb();
    try {
      const fileData = fs.readFileSync(localDbPath, 'utf8');
      const helpers = JSON.parse(fileData);
      return helpers.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } catch (err) {
      console.error('Error reading local database file:', err);
      return [];
    }
  }
}
