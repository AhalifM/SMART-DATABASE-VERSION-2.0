/**
 * Field Mapper Utility - Handles field name standardization between Cipta KIR and Profile KIR
 * This ensures consistent data retrieval and storage across the application
 */

// Field mapping configurations for different collections
const FIELD_MAPPINGS = {
  kir_pendidikan: {
    // Cipta KIR -> Profile KIR mappings
    tahap_pendidikan: 'tahap',
    bidang_pengajian: 'bidang',
    nama_sekolah: 'institusi',
    // Reverse mappings for Profile KIR -> Cipta KIR
    tahap: 'tahap_pendidikan',
    bidang: 'bidang_pengajian',
    institusi: 'nama_sekolah'
  },
  
  kir_pekerjaan: {
    // Cipta KIR -> Profile KIR mappings
    status_pekerjaan: 'status',
    jenis_pekerjaan: 'jenis',
    nama_majikan: 'majikan',
    gaji_bulanan: 'pendapatan_bulanan',
    alamat_kerja: 'lokasi',
    pengalaman_kerja: 'pengalaman',
    // Reverse mappings for Profile KIR -> Cipta KIR
    status: 'status_pekerjaan',
    jenis: 'jenis_pekerjaan',
    majikan: 'nama_majikan',
    pendapatan_bulanan: 'gaji_bulanan',
    lokasi: 'alamat_kerja',
    pengalaman: 'pengalaman_kerja'
  },
  
  kir_kesihatan: {
    // Cipta KIR -> Profile KIR mappings
    catatan_kesihatan: 'catatan',
    // Reverse mappings for Profile KIR -> Cipta KIR
    catatan: 'catatan_kesihatan'
  },
  
  // Collections with consistent field names (no mapping needed, but included for completeness)
  kir_kafa: {
    // All fields are consistent between Cipta and Profile KIR
    // No field mapping required
  },
  
  kir_air: {
    // All fields are consistent between Cipta and Profile KIR
    // No field mapping required
  },
  
  kir_pasangan: {
    // All fields are consistent between Cipta and Profile KIR
    // No field mapping required
  },
  
  kir_pendapatan: {
    // All fields are consistent between Cipta and Profile KIR
    // No field mapping required
  },
  
  kir_perbelanjaan: {
    // All fields are consistent between Cipta and Profile KIR
    // No field mapping required
  },
  
  kir_bantuan_bulanan: {
    // All fields are consistent between Cipta and Profile KIR
    // No field mapping required
  },
  
  kir_dokumen: {
    // All fields are consistent between Cipta and Profile KIR
    // No field mapping required
  }
};

/**
 * Maps field names from Cipta KIR format to Profile KIR format
 * @param {string} collection - Collection name (e.g., 'kir_pendidikan')
 * @param {Object} data - Data object with Cipta KIR field names
 * @returns {Object} Data object with Profile KIR field names
 */
export function mapCiptaToProfile(collection, data) {
  if (!data || typeof data !== 'object') {
    return data;
  }
  
  const mappings = FIELD_MAPPINGS[collection];
  if (!mappings) {
    return data; // No mappings defined for this collection
  }
  
  const mappedData = { ...data };
  
  // Apply field name mappings
  Object.keys(data).forEach(key => {
    if (mappings[key] && !mappedData[mappings[key]]) {
      // Map the field and remove the original if it's a Cipta KIR field
      mappedData[mappings[key]] = data[key];
      
      // Only delete if we're mapping from Cipta format to Profile format
      const isCiptaField = isCiptaKIRField(collection, key);
      if (isCiptaField) {
        delete mappedData[key];
      }
    }
  });
  
  return mappedData;
}

/**
 * Maps field names from Profile KIR format to Cipta KIR format
 * @param {string} collection - Collection name (e.g., 'kir_pendidikan')
 * @param {Object} data - Data object with Profile KIR field names
 * @returns {Object} Data object with Cipta KIR field names
 */
export function mapProfileToCipta(collection, data) {
  if (!data || typeof data !== 'object') {
    return data;
  }
  
  const mappings = FIELD_MAPPINGS[collection];
  if (!mappings) {
    return data; // No mappings defined for this collection
  }
  
  const mappedData = { ...data };
  
  // Apply reverse field name mappings
  Object.keys(data).forEach(key => {
    if (mappings[key] && !mappedData[mappings[key]]) {
      // Map the field and remove the original if it's a Profile KIR field
      mappedData[mappings[key]] = data[key];
      
      // Only delete if we're mapping from Profile format to Cipta format
      const isProfileField = isProfileKIRField(collection, key);
      if (isProfileField) {
        delete mappedData[key];
      }
    }
  });
  
  return mappedData;
}

/**
 * Normalizes data to include both field name formats for maximum compatibility
 * @param {string} collection - Collection name
 * @param {Object} data - Data object
 * @returns {Object} Data object with both field name formats
 */
export function normalizeFieldNames(collection, data) {
  if (!data || typeof data !== 'object') {
    return data;
  }
  
  const mappings = FIELD_MAPPINGS[collection];
  if (!mappings) {
    return data;
  }
  
  const normalizedData = { ...data };
  
  // Add both field name formats
  Object.keys(data).forEach(key => {
    if (mappings[key] && !normalizedData[mappings[key]]) {
      normalizedData[mappings[key]] = data[key];
    }
  });
  
  return normalizedData;
}

/**
 * Checks if a field name is from Cipta KIR format
 * @param {string} collection - Collection name
 * @param {string} fieldName - Field name to check
 * @returns {boolean} True if it's a Cipta KIR field
 */
export function isCiptaKIRField(collection, fieldName) {
  const ciptaFields = {
    kir_pendidikan: ['tahap', 'bidang', 'institusi'],
    kir_pekerjaan: ['status', 'jenis', 'majikan', 'pendapatan_bulanan', 'lokasi', 'pengalaman'],
    kir_kesihatan: ['catatan'],
    // Collections with consistent field names
    kir_kafa: [],
    kir_air: [],
    kir_pasangan: [],
    kir_pendapatan: [],
    kir_perbelanjaan: [],
    kir_bantuan_bulanan: [],
    kir_dokumen: []
  };
  
  return ciptaFields[collection]?.includes(fieldName) || false;
}

/**
 * Checks if a field name is from Profile KIR format
 * @param {string} collection - Collection name
 * @param {string} fieldName - Field name to check
 * @returns {boolean} True if it's a Profile KIR field
 */
export function isProfileKIRField(collection, fieldName) {
  const profileFields = {
    kir_pendidikan: ['tahap_pendidikan', 'bidang_pengajian', 'nama_sekolah'],
    kir_pekerjaan: ['status_pekerjaan', 'jenis_pekerjaan', 'nama_majikan', 'gaji_bulanan', 'alamat_kerja', 'pengalaman_kerja'],
    kir_kesihatan: ['catatan_kesihatan'],
    // Collections with consistent field names
    kir_kafa: [],
    kir_air: [],
    kir_pasangan: [],
    kir_pendapatan: [],
    kir_perbelanjaan: [],
    kir_bantuan_bulanan: [],
    kir_dokumen: []
  };
  
  return profileFields[collection]?.includes(fieldName) || false;
}

/**
 * Gets the standardized field name (prefers Cipta KIR format as primary)
 * @param {string} collection - Collection name
 * @param {string} fieldName - Field name to standardize
 * @returns {string} Standardized field name
 */
export function getStandardFieldName(collection, fieldName) {
  const mappings = FIELD_MAPPINGS[collection];
  if (!mappings) {
    return fieldName;
  }
  
  // If it's a Profile KIR field, return the Cipta KIR equivalent
  if (isProfileKIRField(collection, fieldName)) {
    return mappings[fieldName] || fieldName;
  }
  
  // Otherwise, return as-is (already in standard format or not mapped)
  return fieldName;
}

export { FIELD_MAPPINGS };