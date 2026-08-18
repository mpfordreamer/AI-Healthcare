const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8001') + '/api/scribe';

const TOKEN_KEY = 'auth_token';
const getToken = () => localStorage.getItem(TOKEN_KEY);

const getAuthHeaders = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/**
 * Uploads an audio file (.wav, .mp3, .m4a) or recorded audio Blob to be transcribed
 * and summarized into a SOAP CPPT note.
 */
export const uploadAudioScribe = async (fileBlob, filename = 'recording.wav') => {
  const formData = new FormData();
  formData.append('file', fileBlob, filename);

  const response = await fetch(`${API_BASE}/upload-audio`, {
    method: 'POST',
    headers: {
      ...getAuthHeaders(),
    },
    body: formData,
  });

  if (!response.ok) {
    let detail = 'Gagal memproses rekaman suara.';
    try {
      const data = await response.json();
      detail = data.detail || detail;
    } catch {
      // fallback
    }
    throw new Error(detail);
  }

  return response.json();
};

/**
 * Sends manual clinical notes/text to be structured into a standard SOAP CPPT note.
 */
export const generateSoapFromText = async (text) => {
  const response = await fetch(`${API_BASE}/soap`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    let detail = 'Gagal menghasilkan SOAP dari teks.';
    try {
      const data = await response.json();
      detail = data.detail || detail;
    } catch {
      // fallback
    }
    throw new Error(detail);
  }

  return response.json();
};

/**
 * Saves a new SOAP note to MySQL database.
 */
export const saveScribeNote = async (noteData) => {
  const response = await fetch(`${API_BASE}/notes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(noteData),
  });

  if (!response.ok) {
    let detail = 'Gagal menyimpan catatan SOAP ke database.';
    try {
      const data = await response.json();
      detail = data.detail || detail;
    } catch {
      // fallback
    }
    throw new Error(detail);
  }

  return response.json();
};

/**
 * Retrieves all saved SOAP notes from MySQL database.
 */
export const getScribeNotes = async () => {
  const response = await fetch(`${API_BASE}/notes`, {
    method: 'GET',
    headers: {
      ...getAuthHeaders(),
    },
  });

  if (!response.ok) {
    throw new Error('Gagal mengambil daftar catatan SOAP dari database.');
  }

  return response.json();
};

/**
 * Updates an existing SOAP note in MySQL database.
 */
export const updateScribeNote = async (id, noteData) => {
  const response = await fetch(`${API_BASE}/notes/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(noteData),
  });

  if (!response.ok) {
    throw new Error('Gagal memperbarui catatan SOAP.');
  }

  return response.json();
};

/**
 * Deletes a single SOAP note by ID from MySQL database.
 */
export const deleteScribeNote = async (id) => {
  const response = await fetch(`${API_BASE}/notes/${id}`, {
    method: 'DELETE',
    headers: {
      ...getAuthHeaders(),
    },
  });

  if (!response.ok) {
    throw new Error('Gagal menghapus catatan SOAP.');
  }

  return response.json();
};

/**
 * Batch deletes multiple SOAP notes by array of IDs.
 */
export const deleteBatchScribeNotes = async (ids) => {
  const response = await fetch(`${API_BASE}/notes/batch`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify({ ids }),
  });

  if (!response.ok) {
    throw new Error('Gagal menghapus catatan yang dipilih.');
  }

  return response.json();
};

/**
 * Deletes ALL SOAP notes in MySQL database.
 */
export const deleteAllScribeNotes = async () => {
  const response = await fetch(`${API_BASE}/notes`, {
    method: 'DELETE',
    headers: {
      ...getAuthHeaders(),
    },
  });

  if (!response.ok) {
    throw new Error('Gagal menghapus seluruh catatan SOAP.');
  }

  return response.json();
};

